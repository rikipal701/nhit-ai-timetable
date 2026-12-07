import os
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote_plus

from flask import Flask, jsonify, request, send_from_directory
from sqlalchemy import (
    Boolean,
    Column,
    ForeignKey,
    Integer,
    String,
    Table,
    UniqueConstraint,
    create_engine,
    delete,
    event,
    func,
    select,
)
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import DeclarativeBase, Session, relationship


ROOT = Path(__file__).resolve().parent
PERIODS = (
    ("10:00", "11:00"),
    ("11:00", "12:00"),
    ("12:00", "13:00"),
    ("13:00", "13:45"),
    ("13:45", "14:45"),
    ("14:45", "15:45"),
    ("15:45", "16:45"),
)
NON_SUBJECT_LABELS = {"recess", "tiffin", "free"}


class Base(DeclarativeBase):
    pass


teacher_subjects = Table(
    "teacher_subjects",
    Base.metadata,
    Column("subject_id", ForeignKey("subjects.id", ondelete="CASCADE"), primary_key=True),
    Column("teacher_id", ForeignKey("teachers.id", ondelete="CASCADE"), primary_key=True),
    Column("position", Integer, nullable=False, default=0),
)

timetable_teachers = Table(
    "timetable_teachers",
    Base.metadata,
    Column("timetable_id", ForeignKey("timetable.id", ondelete="CASCADE"), primary_key=True),
    Column("teacher_id", ForeignKey("teachers.id", ondelete="CASCADE"), primary_key=True),
    Column("position", Integer, nullable=False, default=0),
)


class Department(Base):
    __tablename__ = "departments"

    id = Column(String(60), primary_key=True)
    name = Column(String(140), nullable=False)
    short = Column(String(20), nullable=False, unique=True)
    course = Column(String(180), nullable=False, default="")
    academic_year = Column(String(40), nullable=False, default="")
    semester = Column(String(40), nullable=False, default="")
    routine = Column(String(60), nullable=False, default="")


class Teacher(Base):
    __tablename__ = "teachers"
    __table_args__ = (
        UniqueConstraint("department_id", "code", name="uq_teacher_dept_code"),
    )

    id = Column(String(100), primary_key=True)
    department_id = Column(ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    code = Column(String(16), nullable=False)
    name = Column(String(120), nullable=False, default="")
    designation = Column(String(70), nullable=False, default="")
    verified = Column(Boolean, nullable=False, default=True)
    subjects = relationship("Subject", secondary=teacher_subjects, back_populates="teachers")


class SchoolClass(Base):
    __tablename__ = "classes"

    id = Column(String(120), primary_key=True)
    department_id = Column(ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    name = Column(String(180), nullable=False)


class Subject(Base):
    __tablename__ = "subjects"
    __table_args__ = (
        UniqueConstraint("department_id", "abbreviation", name="uq_subject_dept_abbreviation"),
    )

    id = Column(String(120), primary_key=True)
    department_id = Column(ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    abbreviation = Column(String(120), nullable=False)
    full_name = Column(String(180), nullable=False, default="")
    code = Column(String(32), nullable=False, default="")
    timetable_only = Column(Boolean, nullable=False, default=False)
    teachers = relationship("Teacher", secondary=teacher_subjects, back_populates="subjects")


class TimetablePeriod(Base):
    __tablename__ = "timetable_periods"
    __table_args__ = (
        UniqueConstraint("department_id", "period_number", name="uq_period_dept_number"),
    )

    id = Column(String(80), primary_key=True)
    department_id = Column(ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    period_number = Column(Integer, nullable=False)
    start_time = Column(String(5), nullable=False)
    end_time = Column(String(5), nullable=False)
    label = Column(String(24), nullable=False)


class TimetableEntry(Base):
    __tablename__ = "timetable"

    id = Column(String(120), primary_key=True)
    class_id = Column(ForeignKey("classes.id", ondelete="CASCADE"), nullable=False)
    department_id = Column(ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    subject_id = Column(ForeignKey("subjects.id", ondelete="SET NULL"), nullable=True)
    period_id = Column(ForeignKey("timetable_periods.id", ondelete="SET NULL"), nullable=True)
    day = Column(Integer, nullable=False)
    start_time = Column(String(5), nullable=False)
    end_time = Column(String(5), nullable=False)
    subject_label = Column(String(140), nullable=False)
    session_type = Column(String(24), nullable=False, default="lecture")
    group_name = Column(String(100), nullable=False, default="")
    category = Column(String(120), nullable=False, default="")
    room = Column(String(80), nullable=False, default="")


class RecentUpdate(Base):
    __tablename__ = "recent_updates"

    id = Column(String(100), primary_key=True)
    message = Column(String(200), nullable=False)
    timestamp = Column(String(40), nullable=False)


class AppSetting(Base):
    __tablename__ = "app_settings"

    key = Column(String(60), primary_key=True)
    value = Column(String(240), nullable=False)


def _database_url():
    url = os.environ.get("NHIT_DATABASE_URL")
    if url:
        return url
    host = os.environ.get("NHIT_DB_HOST")
    if host:
        user = quote_plus(os.environ.get("NHIT_DB_USER", "root"))
        password = quote_plus(os.environ.get("NHIT_DB_PASSWORD", ""))
        port = os.environ.get("NHIT_DB_PORT", "3306")
        name = os.environ.get("NHIT_DB_NAME", "nhit_college_db")
        return f"mysql+pymysql://{user}:{password}@{host}:{port}/{name}?charset=utf8mb4"
    instance_dir = ROOT / "instance"
    instance_dir.mkdir(exist_ok=True)
    return f"sqlite:///{(instance_dir / 'nhit_college_db.sqlite3').as_posix()}"


def _teacher_codes(value):
    return [code.strip().upper() for code in str(value or "").split("/") if code.strip()]


def _parse_time(value):
    if not re.fullmatch(r"\d{2}:\d{2}", str(value or "")):
        raise ValueError(f"Invalid timetable time: {value!r}. Use HH:MM.")
    hours, minutes = (int(part) for part in value.split(":"))
    if hours > 23 or minutes > 59:
        raise ValueError(f"Invalid timetable time: {value!r}.")
    return hours * 60 + minutes


def _state_from_payload(session, payload):
    if not isinstance(payload, dict):
        raise ValueError("Request body must be a JSON object.")

    departments = payload.get("departments")
    classes = payload.get("classes")
    teachers = payload.get("teachers")
    subjects = payload.get("subjects")
    lessons = payload.get("lessons")
    if not all(isinstance(items, list) for items in (departments, classes, teachers, subjects, lessons)):
        raise ValueError("Departments, classes, teachers, subjects, and lessons must be arrays.")
    if not departments:
        raise ValueError("At least one department is required.")

    department_ids = set()
    department_rows = []
    for item in departments:
        department_id = str(item.get("id", "")).strip()
        name = str(item.get("name", "")).strip()
        short = str(item.get("short", "")).strip().upper()
        if not department_id or not name or not short or department_id in department_ids:
            raise ValueError("Every department needs a unique id, name, and short code.")
        department_ids.add(department_id)
        department_rows.append(Department(
            id=department_id,
            name=name,
            short=short,
            course=str(item.get("course", ""))[:180],
            academic_year=str(item.get("academicYear", ""))[:40],
            semester=str(item.get("semester", ""))[:40],
            routine=str(item.get("routine", ""))[:60],
        ))

    teacher_index = {}
    teacher_rows = []
    teacher_ids = set()
    teacher_names = set()
    for item in teachers:
        teacher_id = str(item.get("id", "")).strip() or str(uuid.uuid4())
        department_id = str(item.get("department", "")).strip()
        code = str(item.get("code", "")).strip().upper()
        name = str(item.get("name", "")).strip()
        if department_id not in department_ids or not code or len(code) > 16:
            raise ValueError("Each teacher needs a valid department and code.")
        key = (department_id, code)
        normalized_name = (department_id, name.casefold())
        if key in teacher_index or teacher_id in teacher_ids:
            raise ValueError(f"Duplicate teacher code {code} in {department_id}.")
        if name and normalized_name in teacher_names:
            raise ValueError(f"Duplicate teacher name {name} in {department_id}.")
        teacher_ids.add(teacher_id)
        teacher_names.add(normalized_name)
        teacher_index[key] = teacher_id
        teacher_rows.append(Teacher(
            id=teacher_id,
            department_id=department_id,
            code=code,
            name=name[:120],
            designation=str(item.get("designation", ""))[:70],
            verified=bool(item.get("verified", True)),
        ))

    class_index = {}
    class_rows = []
    for item in classes:
        class_id = str(item.get("id", "")).strip()
        department_id = str(item.get("department", "")).strip()
        name = str(item.get("name", "")).strip()
        if not class_id or class_id in class_index or department_id not in department_ids or not name:
            raise ValueError("Each class needs a unique id, name, and valid department.")
        class_index[class_id] = department_id
        class_rows.append(SchoolClass(id=class_id, department_id=department_id, name=name[:180]))

    subject_index = {}
    subject_rows = []
    subject_teacher_links = []
    for item in subjects:
        subject_id = str(item.get("id", "")).strip() or str(uuid.uuid4())
        department_id = str(item.get("department", "")).strip()
        abbreviation = str(item.get("abbreviation", "")).strip()
        key = (department_id, abbreviation.casefold())
        if department_id not in department_ids or not abbreviation or key in subject_index:
            raise ValueError(f"Subject {abbreviation or '(unnamed)'} is invalid or duplicated.")
        subject_index[key] = subject_id
        subject_rows.append(Subject(
            id=subject_id,
            department_id=department_id,
            abbreviation=abbreviation[:120],
            full_name=str(item.get("fullName", ""))[:180],
            code=str(item.get("code", ""))[:32],
            timetable_only=False,
        ))
        for position, code in enumerate(_teacher_codes(item.get("teacherCodes"))):
            teacher_id = teacher_index.get((department_id, code))
            if not teacher_id:
                raise ValueError(f"Subject {abbreviation} refers to unlisted teacher {code}.")
            subject_teacher_links.append({
                "subject_id": subject_id,
                "teacher_id": teacher_id,
                "position": position,
            })

    period_rows = []
    period_ids = {}
    for department_id in department_ids:
        for index, (start_time, end_time) in enumerate(PERIODS, start=1):
            period_id = f"{department_id}-period-{index}"
            period_ids[(department_id, start_time)] = period_id
            period_rows.append(TimetablePeriod(
                id=period_id,
                department_id=department_id,
                period_number=index,
                start_time=start_time,
                end_time=end_time,
                label=f"{start_time}–{end_time}",
            ))

    timetable_rows = []
    timetable_teacher_links = []
    lesson_ids = set()
    class_intervals = {}
    teacher_intervals = {}
    for item in lessons:
        lesson_id = str(item.get("id", "")).strip() or str(uuid.uuid4())
        class_id = str(item.get("classId", "")).strip()
        department_id = str(item.get("department", "")).strip() or class_index.get(class_id, "")
        subject_label = str(item.get("subject", "")).strip()
        start_time = str(item.get("startTime", "")).strip()
        end_time = str(item.get("endTime", "")).strip()
        day = int(item.get("day", 0))
        if (lesson_id in lesson_ids or class_index.get(class_id) != department_id or
                not subject_label):
            raise ValueError(f"Timetable entry {lesson_id} has an invalid class or subject.")
        lesson_ids.add(lesson_id)
        start_minute = _parse_time(start_time)
        end_minute = _parse_time(end_time)
        if day < 1 or day > 5 or end_minute <= start_minute:
            raise ValueError(f"Timetable entry {lesson_id} has an invalid day or duration.")
        interval_key = (class_id, day)
        if any(start_minute < other_end and other_start < end_minute
               for other_start, other_end in class_intervals.get(interval_key, [])):
            raise ValueError(f"Timetable entry {lesson_id} overlaps another class session.")
        class_intervals.setdefault(interval_key, []).append((start_minute, end_minute))
        subject_id = subject_index.get((department_id, subject_label.casefold()))
        if not subject_id and subject_label.casefold() not in NON_SUBJECT_LABELS:
            subject_id = str(uuid.uuid4())
            subject_index[(department_id, subject_label.casefold())] = subject_id
            subject_rows.append(Subject(
                id=subject_id,
                department_id=department_id,
                abbreviation=subject_label[:120],
                full_name="",
                code="",
                timetable_only=True,
            ))
        timetable_rows.append(TimetableEntry(
            id=lesson_id,
            class_id=class_id,
            department_id=department_id,
            subject_id=subject_id,
            period_id=period_ids.get((department_id, start_time)),
            day=day,
            start_time=start_time,
            end_time=end_time,
            subject_label=subject_label[:140],
            session_type=str(item.get("type", "lecture"))[:24],
            group_name=str(item.get("groupName", ""))[:100],
            category=str(item.get("category", ""))[:120],
            room=str(item.get("room", ""))[:80],
        ))
        for position, code in enumerate(_teacher_codes(item.get("teacherCodes"))):
            teacher_id = teacher_index.get((department_id, code))
            if not teacher_id:
                raise ValueError(f"Timetable entry {lesson_id} refers to unlisted teacher {code}.")
            teacher_interval_key = (teacher_id, day)
            if any(start_minute < other_end and other_start < end_minute
                   for other_start, other_end in teacher_intervals.get(teacher_interval_key, [])):
                raise ValueError(f"Teacher {code} has overlapping timetable entries.")
            teacher_intervals.setdefault(teacher_interval_key, []).append((start_minute, end_minute))
            timetable_teacher_links.append({
                "timetable_id": lesson_id,
                "teacher_id": teacher_id,
                "position": position,
            })

    session.execute(delete(timetable_teachers))
    session.execute(delete(TimetableEntry))
    session.execute(delete(teacher_subjects))
    session.execute(delete(TimetablePeriod))
    session.execute(delete(Subject))
    session.execute(delete(Teacher))
    session.execute(delete(SchoolClass))
    session.execute(delete(Department))
    session.execute(delete(RecentUpdate))
    session.execute(delete(AppSetting))
    session.add_all(department_rows)
    session.flush()
    session.add_all(teacher_rows + class_rows + subject_rows + period_rows)
    session.flush()
    session.add_all(timetable_rows)
    session.flush()
    if subject_teacher_links:
        session.execute(teacher_subjects.insert(), subject_teacher_links)
    if timetable_teacher_links:
        session.execute(timetable_teachers.insert(), timetable_teacher_links)
    session.add_all([
        AppSetting(key="institution", value=str(payload.get("institution") or "The New Horizons Institute of Technology (NHIT)")[:240]),
        AppSetting(key="location", value=str(payload.get("location") or "Durgapur, West Bengal, India")[:240]),
    ])

    recent_updates = payload.get("recentUpdates", [])
    for item in recent_updates[:10] if isinstance(recent_updates, list) else []:
        if isinstance(item, dict) and item.get("message"):
            session.add(RecentUpdate(
                id=str(item.get("id") or uuid.uuid4()),
                message=str(item["message"])[:200],
                timestamp=str(item.get("timestamp") or datetime.now(timezone.utc).isoformat())[:40],
            ))


def _serialize_state(session):
    departments = session.scalars(select(Department).order_by(Department.short)).all()
    classes = session.scalars(select(SchoolClass).order_by(SchoolClass.name)).all()
    teachers = session.scalars(select(Teacher).order_by(Teacher.code)).all()
    subjects = session.scalars(select(Subject).where(Subject.timetable_only.is_(False))).all()
    lessons = session.scalars(select(TimetableEntry).order_by(TimetableEntry.day, TimetableEntry.start_time)).all()
    updates = session.scalars(select(RecentUpdate).order_by(RecentUpdate.timestamp.desc()).limit(10)).all()

    teacher_subject_names = {teacher.id: [] for teacher in teachers}
    for subject in subjects:
        assigned = session.execute(
            select(teacher_subjects.c.teacher_id, teacher_subjects.c.position)
            .where(teacher_subjects.c.subject_id == subject.id)
            .order_by(teacher_subjects.c.position)
        ).all()
        for teacher_id, _ in assigned:
            teacher_subject_names.setdefault(teacher_id, []).append(subject.full_name or subject.abbreviation)

    teacher_code_by_id = {teacher.id: teacher.code for teacher in teachers}
    lesson_teacher_codes = {}
    for lesson in lessons:
        assigned = session.execute(
            select(timetable_teachers.c.teacher_id, timetable_teachers.c.position)
            .where(timetable_teachers.c.timetable_id == lesson.id)
            .order_by(timetable_teachers.c.position)
        ).all()
        lesson_teacher_codes[lesson.id] = "/".join(
            teacher_code_by_id[teacher_id] for teacher_id, _ in assigned
            if teacher_id in teacher_code_by_id
        )

    subject_teacher_codes = {}
    for subject in subjects:
        assigned = session.execute(
            select(teacher_subjects.c.teacher_id, teacher_subjects.c.position)
            .where(teacher_subjects.c.subject_id == subject.id)
            .order_by(teacher_subjects.c.position)
        ).all()
        subject_teacher_codes[subject.id] = "/".join(
            teacher_code_by_id[teacher_id] for teacher_id, _ in assigned
            if teacher_id in teacher_code_by_id
        )

    settings = {
        item.key: item.value
        for item in session.scalars(select(AppSetting)).all()
    }
    return {
        "version": 5,
        "timetableInitialized": True,
        "institution": settings.get("institution", "The New Horizons Institute of Technology (NHIT)"),
        "location": settings.get("location", "Durgapur, West Bengal, India"),
        "departments": [{
            "id": item.id,
            "name": item.name,
            "short": item.short,
            "course": item.course,
            "academicYear": item.academic_year,
            "semester": item.semester,
            "routine": item.routine,
        } for item in departments],
        "classes": [{
            "id": item.id,
            "department": item.department_id,
            "name": item.name,
        } for item in classes],
        "teachers": [{
            "id": item.id,
            "department": item.department_id,
            "code": item.code,
            "name": item.name,
            "designation": item.designation,
            "verified": item.verified,
            "subject": ", ".join(teacher_subject_names.get(item.id, [])),
        } for item in teachers],
        "subjects": [{
            "id": item.id,
            "department": item.department_id,
            "abbreviation": item.abbreviation,
            "fullName": item.full_name,
            "code": item.code,
            "teacherCodes": subject_teacher_codes.get(item.id, ""),
        } for item in subjects],
        "lessons": [{
            "id": item.id,
            "classId": item.class_id,
            "department": item.department_id,
            "day": item.day,
            "slot": next(
                (index for index, (start, _) in enumerate(PERIODS) if start == item.start_time),
                0,
            ),
            "startTime": item.start_time,
            "endTime": item.end_time,
            "subject": item.subject_label,
            "teacherCodes": lesson_teacher_codes.get(item.id, ""),
            "groupName": item.group_name,
            "category": item.category,
            "room": item.room,
            "type": item.session_type,
        } for item in lessons],
        "recentUpdates": [{
            "id": item.id,
            "message": item.message,
            "timestamp": item.timestamp,
        } for item in updates],
    }


def _teacher_json(session, teacher):
    state = _serialize_state(session)
    data = next((item for item in state["teachers"] if item["id"] == teacher.id), None)
    if not data:
        return None
    department = next((item for item in state["departments"] if item["id"] == teacher.department_id), None)
    data["departmentName"] = department["name"] if department else ""
    data["subjects"] = [
        item["fullName"] or item["abbreviation"]
        for item in state["subjects"]
        if item["department"] == teacher.department_id and teacher.code in item["teacherCodes"].split("/")
    ]
    data["schedule"] = [
        item for item in state["lessons"]
        if item["department"] == teacher.department_id and teacher.code in item["teacherCodes"].split("/")
    ]
    return data


def _json_error(message, status):
    return jsonify({"error": message}), status


def create_app(database_url=None):
    app = Flask(__name__, static_folder=None)
    url = database_url or _database_url()
    engine = create_engine(url, pool_pre_ping=True)
    if engine.dialect.name == "sqlite":
        @event.listens_for(engine, "connect")
        def enable_sqlite_foreign_keys(connection, _record):
            cursor = connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()
    Base.metadata.create_all(engine)
    app.extensions["nhit_engine"] = engine
    app.extensions["nhit_database_name"] = engine.dialect.name

    @app.get("/")
    def index_page():
        return send_from_directory(ROOT, "index.html")

    @app.get("/app.js")
    @app.get("/styles.css")
    def frontend_asset():
        return send_from_directory(ROOT, request.path.lstrip("/"))

    @app.get("/assets/<path:filename>")
    def asset_file(filename):
        return send_from_directory(ROOT / "assets", filename)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "database": app.extensions["nhit_database_name"]})

    @app.get("/api/bootstrap")
    def bootstrap():
        with Session(engine) as session:
            initialized = session.scalar(select(Department.id).limit(1)) is not None
            return jsonify({
                "initialized": initialized,
                "database": app.extensions["nhit_database_name"],
                "state": _serialize_state(session) if initialized else None,
            })

    @app.put("/api/state")
    def save_state():
        payload = request.get_json(silent=True)
        try:
            with Session(engine) as session:
                with session.begin():
                    _state_from_payload(session, payload)
            return jsonify({"saved": True, "database": app.extensions["nhit_database_name"]})
        except (ValueError, TypeError, KeyError) as error:
            return _json_error(str(error), 400)
        except IntegrityError as error:
            return _json_error(f"Database constraint rejected the timetable: {error.orig}", 409)

    @app.route("/api/teachers", methods=["GET", "POST"])
    def teachers_collection():
        if request.method == "POST":
            payload = request.get_json(silent=True) or {}
            department_id = str(payload.get("department", "")).strip()
            code = str(payload.get("code", "")).strip().upper()
            name = str(payload.get("name", "")).strip()
            if not department_id or not code or len(code) > 16 or not name:
                return _json_error("Department, teacher code, and name are required.", 400)
            with Session(engine) as session:
                with session.begin():
                    if session.get(Department, department_id) is None:
                        return _json_error("Department not found.", 404)
                    duplicate = session.scalar(select(Teacher.id).where(
                        Teacher.department_id == department_id,
                        Teacher.code == code,
                    ))
                    duplicate_name = session.scalar(select(Teacher.id).where(
                        Teacher.department_id == department_id,
                        func.lower(Teacher.name) == name.casefold(),
                    ))
                    if duplicate or duplicate_name:
                        return _json_error(f"Teacher {code} or name {name} already exists in this department.", 409)
                    teacher = Teacher(
                        id=str(payload.get("id") or uuid.uuid4()),
                        department_id=department_id,
                        code=code,
                        name=name[:120],
                        designation=str(payload.get("designation", ""))[:70],
                        verified=bool(payload.get("verified", True)),
                    )
                    session.add(teacher)
                    session.flush()
                    result = _teacher_json(session, teacher)
            return jsonify(result), 201

        with Session(engine) as session:
            state = _serialize_state(session)
            department_names = {
                item["id"]: item["name"].casefold()
                for item in state["departments"]
            }
            results = state["teachers"]
            department = request.args.get("department", "").casefold()
            designation = request.args.get("designation", "").casefold()
            subject = request.args.get("subject", "").casefold()
            query = request.args.get("q", "").casefold()
            results = [
                item for item in results
                if (not department or item["department"] == department or department_names.get(item["department"]) == department)
                and (not designation or designation in item["designation"].casefold())
                and (not subject or subject in item["subject"].casefold())
                and (not query or query in f'{item["code"]} {item["name"]} {item["subject"]}'.casefold())
            ]
            return jsonify(results)

    @app.route("/api/teachers/<teacher_id>", methods=["GET", "PUT", "DELETE"])
    def teacher_detail(teacher_id):
        with Session(engine) as session:
            teacher = session.get(Teacher, teacher_id)
            if teacher is None:
                return _json_error("Teacher not found.", 404)
            if request.method == "GET":
                return jsonify(_teacher_json(session, teacher))
            if request.method == "DELETE":
                session.execute(delete(teacher_subjects).where(teacher_subjects.c.teacher_id == teacher.id))
                session.execute(delete(timetable_teachers).where(timetable_teachers.c.teacher_id == teacher.id))
                session.delete(teacher)
                session.commit()
                return jsonify({"deleted": True})

            payload = request.get_json(silent=True) or {}
            code = str(payload.get("code", teacher.code)).strip().upper()
            name = str(payload.get("name", teacher.name)).strip()
            designation = str(payload.get("designation", teacher.designation)).strip()
            duplicate = session.scalar(select(Teacher.id).where(
                Teacher.department_id == teacher.department_id,
                Teacher.code == code,
                Teacher.id != teacher.id,
            ))
            duplicate_name = session.scalar(select(Teacher.id).where(
                Teacher.department_id == teacher.department_id,
                func.lower(Teacher.name) == name.casefold(),
                Teacher.id != teacher.id,
            )) if name else None
            if len(code) > 16:
                return _json_error("Teacher codes are limited to 16 characters.", 400)
            if duplicate or duplicate_name:
                return _json_error(f"Teacher {code} or name {name} already exists in this department.", 409)
            teacher.code = code
            teacher.name = name[:120]
            teacher.designation = designation[:70]
            teacher.verified = bool(payload.get("verified", bool(name and designation)))
            session.commit()
            return jsonify(_teacher_json(session, teacher))

    @app.get("/api/timetable")
    def timetable():
        with Session(engine) as session:
            state = _serialize_state(session)
            department = request.args.get("department", "")
            class_id = request.args.get("class_id", "")
            teacher_id = request.args.get("teacher_id", "")
            day = request.args.get("day", type=int)
            teacher_code = None
            if teacher_id:
                teacher = session.get(Teacher, teacher_id)
                if teacher is None:
                    return _json_error("Teacher not found.", 404)
                teacher_code = teacher.code
            lessons = [
                item for item in state["lessons"]
                if (not department or item["department"] == department)
                and (not class_id or item["classId"] == class_id)
                and (day is None or item["day"] == day)
                and (not teacher_code or teacher_code in item["teacherCodes"].split("/"))
            ]
            return jsonify(lessons)

    @app.get("/api/search")
    def search():
        query = request.args.get("q", "").strip().casefold()
        if len(query) < 2:
            return jsonify([])
        with Session(engine) as session:
            state = _serialize_state(session)
            matches = []
            for teacher in state["teachers"]:
                value = f'{teacher["name"]} {teacher["code"]} {teacher["designation"]} {teacher["subject"]}'
                if query in value.casefold():
                    matches.append({"type": "teacher", **teacher})
            for subject in state["subjects"]:
                value = f'{subject["abbreviation"]} {subject["fullName"]}'
                if query in value.casefold():
                    matches.append({"type": "subject", **subject})
            for department in state["departments"]:
                if query in f'{department["name"]} {department["short"]}'.casefold():
                    matches.append({"type": "department", **department})
            for class_item in state["classes"]:
                if query in class_item["name"].casefold():
                    matches.append({"type": "class", **class_item})
            return jsonify(matches[:25])

    @app.get("/api/reports/summary")
    def report_summary():
        with Session(engine) as session:
            state = _serialize_state(session)
            departments = [{
                "id": item["id"],
                "name": item["name"],
                "short": item["short"],
                "teacherCount": sum(
                    teacher["department"] == item["id"] and teacher["verified"]
                    for teacher in state["teachers"]
                ),
                "totalTeacherRecords": sum(
                    teacher["department"] == item["id"] for teacher in state["teachers"]
                ),
            } for item in state["departments"]]
            return jsonify({
                "totalTeachers": sum(item["verified"] for item in state["teachers"]),
                "totalTeacherRecords": len(state["teachers"]),
                "totalDepartments": len(state["departments"]),
                "totalSubjects": len(state["subjects"]),
                "departments": departments,
                "recentUpdates": state["recentUpdates"],
            })

    @app.errorhandler(404)
    def not_found(_error):
        if request.path.startswith("/api/"):
            return _json_error("API endpoint not found.", 404)
        return "Not found", 404

    return app


if __name__ == "__main__":
    application = create_app()
    application.run(
        host=os.environ.get("NHIT_HOST", "127.0.0.1"),
        port=int(os.environ.get("NHIT_PORT", "5000")),
        debug=os.environ.get("NHIT_DEBUG", "").lower() == "true",
    )
