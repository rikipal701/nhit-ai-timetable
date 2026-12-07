const STORAGE_KEY = "nhit-college-timetable-v3";
const ME_STORAGE_KEY = "nhit-mechanical-a1-timetable-v1";
const DAYS = [
  { index: 1, name: "Monday", short: "Mon" },
  { index: 2, name: "Tuesday", short: "Tue" },
  { index: 3, name: "Wednesday", short: "Wed" },
  { index: 4, name: "Thursday", short: "Thu" },
  { index: 5, name: "Friday", short: "Fri" },
];
const SLOTS = [
  { start: "10:00", end: "11:00", label: "10:00–11:00" },
  { start: "11:00", end: "12:00", label: "11:00–12:00" },
  { start: "12:00", end: "13:00", label: "12:00–13:00" },
  { start: "13:00", end: "13:45", label: "13:00–13:45" },
  { start: "13:45", end: "14:45", label: "13:45–14:45" },
  { start: "14:45", end: "15:45", label: "14:45–15:45" },
  { start: "15:45", end: "16:45", label: "15:45–16:45" }
];
const DEPARTMENTS = [
  { id: "cst", name: "Computer Science and Technology", short: "CST", course: "Diploma in Computer Science and Technology", academicYear: "3rd Year", semester: "5th Semester", routine: "July 2026" },
  { id: "mechanical", name: "Mechanical Engineering", short: "ME", course: "Diploma in Mechanical Engineering" }
];
const ME_TEACHERS = [
  { code: "AC", name: "Arunangshu Chakraborty", designation: "Lecturer", subject: "FMM" },
  { code: "TD", name: "Tanushree Dey", designation: "Lecturer", subject: "PE, PPE" },
  { code: "SKR", name: "Sanjay Kumar Rakshit", designation: "Vice Principal", subject: "AMP" },
  { code: "AM", name: "Abhinandan Mitra", designation: "Lecturer", subject: "Major Project" },
  { code: "SC", name: "Sunetra Chaterjee", designation: "Lecturer", subject: "SS COMP" },
  { code: "KS", name: "Krishanu Sarkar", designation: "Lecturer", subject: "AE" },
  { code: "PN", name: "Pallab Naskar", designation: "HOD", subject: "PPE" },
  { code: "RC", name: "Raktima Chakraborty", designation: "Lecturer", subject: "SS ENG" },
  { code: "PM", name: "", designation: "", verified: false, subject: "" }
];
const ME_SUBJECTS = [
  ["FMM", "AC"], ["PE", "TD"], ["AMP", "SKR"], ["SS COMP", "SC"],
  ["PPE", "TD/PN"], ["AE", "KS"], ["SS ENG", "RC"],
  ["FMM/PE LAB", "AC/TD"], ["AE LAB", "KS"], ["AMP WORKSHOP", "SKR"],
  ["MAJOR PROJECT", "AM/AC/PM"]
].map(([abbreviation, teacherCodes]) => ({
  id: `subject-${abbreviation.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  abbreviation,
  fullName: "",
  teacherCodes
}));
const ME_CLASS = {
  id: "class-mechanical-a1",
  department: "mechanical",
  name: "Diploma in Mechanical Engineering · Section A1"
};
const ME_SCHEDULE = [
  { day: 1, startTime: "10:00", endTime: "12:00", subject: "FMM/PE LAB", teacherCodes: "AC/TD", type: "lab" },
  { day: 1, startTime: "12:00", endTime: "13:00", subject: "FMM", teacherCodes: "AC", type: "lecture" },
  { day: 1, startTime: "13:00", endTime: "13:45", subject: "TIFFIN", teacherCodes: "", type: "break" },
  { day: 1, startTime: "13:45", endTime: "15:45", subject: "AMP WORKSHOP", teacherCodes: "SKR", type: "lab" },
  { day: 1, startTime: "15:45", endTime: "16:45", subject: "MAJOR PROJECT", teacherCodes: "AM/AC", type: "project" },
  { day: 2, startTime: "10:00", endTime: "11:00", subject: "AMP", teacherCodes: "SKR", type: "lecture" },
  { day: 2, startTime: "11:00", endTime: "12:00", subject: "SS COMP", teacherCodes: "SC", type: "lecture" },
  { day: 2, startTime: "12:00", endTime: "13:00", subject: "PE", teacherCodes: "TD", type: "lecture" },
  { day: 2, startTime: "13:00", endTime: "13:45", subject: "TIFFIN", teacherCodes: "", type: "break" },
  { day: 2, startTime: "13:45", endTime: "15:45", subject: "AE LAB", teacherCodes: "KS", type: "lab" },
  { day: 2, startTime: "15:45", endTime: "16:45", subject: "FREE", teacherCodes: "", type: "free" },
  { day: 3, startTime: "10:00", endTime: "12:00", subject: "AMP WORKSHOP", teacherCodes: "SKR", type: "lab" },
  { day: 3, startTime: "12:00", endTime: "13:00", subject: "PPE", teacherCodes: "PN", type: "lecture" },
  { day: 3, startTime: "13:00", endTime: "13:45", subject: "TIFFIN", teacherCodes: "", type: "break" },
  { day: 3, startTime: "13:45", endTime: "14:45", subject: "AMP", teacherCodes: "SKR", type: "lecture" },
  { day: 3, startTime: "14:45", endTime: "15:45", subject: "FMM", teacherCodes: "AC", type: "lecture" },
  { day: 3, startTime: "15:45", endTime: "16:45", subject: "MAJOR PROJECT", teacherCodes: "PM/AC", type: "project" },
  { day: 4, startTime: "10:00", endTime: "11:00", subject: "AMP", teacherCodes: "SKR", type: "lecture" },
  { day: 4, startTime: "11:00", endTime: "12:00", subject: "PE", teacherCodes: "TD", type: "lecture" },
  { day: 4, startTime: "12:00", endTime: "13:00", subject: "AE", teacherCodes: "KS", type: "lecture" },
  { day: 4, startTime: "13:00", endTime: "13:45", subject: "TIFFIN", teacherCodes: "", type: "break" },
  { day: 4, startTime: "13:45", endTime: "14:45", subject: "PPE", teacherCodes: "PN", type: "lecture" },
  { day: 4, startTime: "14:45", endTime: "15:45", subject: "SS ENG", teacherCodes: "RC", type: "lecture" },
  { day: 4, startTime: "15:45", endTime: "16:45", subject: "FREE", teacherCodes: "", type: "free" },
  { day: 5, startTime: "10:00", endTime: "11:00", subject: "SS ENG", teacherCodes: "RC", type: "lecture" },
  { day: 5, startTime: "11:00", endTime: "12:00", subject: "FMM", teacherCodes: "AC", type: "lecture" },
  { day: 5, startTime: "12:00", endTime: "13:00", subject: "AE", teacherCodes: "KS", type: "lecture" },
  { day: 5, startTime: "13:00", endTime: "13:45", subject: "TIFFIN", teacherCodes: "", type: "break" },
  { day: 5, startTime: "13:45", endTime: "14:45", subject: "PE", teacherCodes: "TD", type: "lecture" },
  { day: 5, startTime: "14:45", endTime: "16:45", subject: "FMM/PE LAB", teacherCodes: "AC/TD", type: "lab" }
];
const CST_TEACHERS = [
  { code: "AR", name: "Ankita Roy", designation: "Lecturer", subject: "Computer Graphics", verified: true },
  { code: "RB", name: "Ritam Bauri", designation: "Senior Lecturer", subject: "SS COM", verified: true },
  { code: "SD", name: "Shohini Das", designation: "Lecturer", subject: "Internet of Things (IoT)", verified: true },
  { code: "SS", name: "Sohili Shyan", designation: "Lecturer", subject: "Advanced Computer Networking", verified: true },
  { code: "CG", name: "Chaitali Ghose", designation: "Lecturer", subject: "Microprocessor and Microcontroller (MPMC)", verified: true },
  { code: "SM", name: "Subrata Mondal", designation: "Lecturer", subject: "Artificial Intelligence (AI)", verified: true },
  { code: "BC", name: "", designation: "", verified: false },
  { code: "HR", name: "", designation: "", verified: false }
];
const CST_SUBJECTS = [
  { abbreviation: "COMPUTER GRAPHICS", fullName: "Computer Graphics", teacherCodes: "AR" },
  { abbreviation: "ADVANCED COMPUTER NETWORKING", fullName: "Advanced Computer Networking", teacherCodes: "SS" },
  { abbreviation: "IOT", fullName: "Internet of Things (IoT)", teacherCodes: "SD" },
  { abbreviation: "MPMC", fullName: "Microprocessor and Microcontroller (MPMC)", teacherCodes: "CG" },
  { abbreviation: "AI", fullName: "Artificial Intelligence (AI)", teacherCodes: "SM" },
  { abbreviation: "SS COM", fullName: "SS COM", teacherCodes: "RB" },
  { abbreviation: "SS-ENG", fullName: "", teacherCodes: "BC" },
  { abbreviation: "SS-COMP", fullName: "", teacherCodes: "AR" },
  { abbreviation: "MPMC LAB", fullName: "MPMC Lab", teacherCodes: "CG/AR" },
  { abbreviation: "MAJOR PROJECT", fullName: "Major Project", teacherCodes: "RB/SD/SM/AR/SS/CG" },
  { abbreviation: "SPECIAL CLASS FOR JOB", fullName: "Special Class for Job", teacherCodes: "HR" }
].map((subject, index) => ({
  id: `cst-subject-${index + 1}`,
  department: "cst",
  ...subject,
  code: ""
}));
const CST_CLASS = {
  id: "class-cst-3-a",
  department: "cst",
  name: "Diploma in Computer Science and Technology · 3rd Year · Semester 5"
};
const CST_SCHEDULE = [
  { day: 1, startTime: "10:00", endTime: "11:00", subject: "COMPUTER GRAPHICS", teacherCodes: "AR", type: "lecture" },
  { day: 1, startTime: "11:00", endTime: "12:00", subject: "ADVANCED COMPUTER NETWORKING", teacherCodes: "SS", type: "lecture" },
  { day: 1, startTime: "12:00", endTime: "13:00", subject: "IOT", teacherCodes: "SD", type: "lecture" },
  { day: 1, startTime: "13:00", endTime: "13:45", subject: "RECESS", teacherCodes: "", type: "break" },
  { day: 1, startTime: "13:45", endTime: "14:45", subject: "AI", teacherCodes: "SM", type: "lecture" },
  { day: 1, startTime: "14:45", endTime: "16:45", subject: "MAJOR PROJECT GROUP 1", teacherCodes: "RB/SD/SM", type: "project", groupName: "Major Project Group 1" },
  { day: 2, startTime: "10:00", endTime: "11:00", subject: "ADVANCED COMPUTER NETWORKING", teacherCodes: "SS", type: "lecture" },
  { day: 2, startTime: "11:00", endTime: "12:00", subject: "MPMC", teacherCodes: "CG", type: "lecture" },
  { day: 2, startTime: "12:00", endTime: "13:00", subject: "COMPUTER GRAPHICS", teacherCodes: "AR", type: "lecture" },
  { day: 2, startTime: "13:00", endTime: "13:45", subject: "RECESS", teacherCodes: "", type: "break" },
  { day: 2, startTime: "13:45", endTime: "14:45", subject: "SS-ENG", teacherCodes: "BC", type: "lecture" },
  { day: 2, startTime: "14:45", endTime: "16:45", subject: "MPMC LAB", teacherCodes: "CG/AR", type: "lab" },
  { day: 3, startTime: "10:00", endTime: "11:00", subject: "AI", teacherCodes: "SM", type: "lecture" },
  { day: 3, startTime: "11:00", endTime: "12:00", subject: "ADVANCED COMPUTER NETWORKING", teacherCodes: "SS", type: "lecture" },
  { day: 3, startTime: "12:00", endTime: "13:00", subject: "COMPUTER GRAPHICS", teacherCodes: "AR", type: "lecture" },
  { day: 3, startTime: "13:00", endTime: "13:45", subject: "RECESS", teacherCodes: "", type: "break" },
  { day: 3, startTime: "13:45", endTime: "14:45", subject: "IOT", teacherCodes: "SD", type: "lecture" },
  { day: 3, startTime: "14:45", endTime: "16:45", subject: "MAJOR PROJECT GROUP 2", teacherCodes: "AR/SS/CG", type: "project", groupName: "Major Project Group 2" },
  { day: 4, startTime: "10:00", endTime: "11:00", subject: "IOT", teacherCodes: "SD", type: "lecture" },
  { day: 4, startTime: "11:00", endTime: "12:00", subject: "AI", teacherCodes: "SM", type: "lecture" },
  { day: 4, startTime: "12:00", endTime: "13:00", subject: "COMPUTER GRAPHICS", teacherCodes: "AR", type: "lecture" },
  { day: 4, startTime: "13:00", endTime: "13:45", subject: "RECESS", teacherCodes: "", type: "break" },
  { day: 4, startTime: "13:45", endTime: "14:45", subject: "MPMC", teacherCodes: "CG", type: "lecture" },
  { day: 4, startTime: "14:45", endTime: "15:45", subject: "SS-ENG", teacherCodes: "BC", type: "lecture" },
  { day: 4, startTime: "15:45", endTime: "16:45", subject: "SS-COMP", teacherCodes: "AR", type: "lecture" },
  { day: 5, startTime: "10:00", endTime: "11:00", subject: "AI", teacherCodes: "SM", type: "lecture" },
  { day: 5, startTime: "11:00", endTime: "12:00", subject: "MPMC", teacherCodes: "CG", type: "lecture" },
  { day: 5, startTime: "12:00", endTime: "13:00", subject: "ADVANCED COMPUTER NETWORKING", teacherCodes: "SS", type: "lecture" },
  { day: 5, startTime: "13:00", endTime: "13:45", subject: "RECESS", teacherCodes: "", type: "break" },
  { day: 5, startTime: "13:45", endTime: "14:45", subject: "IOT", teacherCodes: "SD", type: "lecture" },
  { day: 5, startTime: "14:45", endTime: "16:45", subject: "SPECIAL CLASS FOR JOB", teacherCodes: "HR", type: "special", category: "Placement and Career Development" }
].map((lesson, index) => ({
  ...lesson,
  id: `cst-lesson-${lesson.day}-${index + 1}`,
  department: "cst",
  classId: CST_CLASS.id,
  slot: Math.max(0, SLOTS.findIndex((slot) => slot.start === lesson.startTime))
}));

function createDefaultState() {
  return {
    version: 5,
    institution: "The New Horizons Institute of Technology (NHIT)",
    location: "Durgapur, West Bengal, India",
    departments: DEPARTMENTS.map((item) => ({ ...item })),
    academicYear: "3rd Year",
    semester: "5th Semester",
    routine: "July 2026",
    classes: [{ ...CST_CLASS }, { ...ME_CLASS }],
    classCatalogInitialized: true,
    teachers: [
      ...CST_TEACHERS.map((teacher) => ({
        id: `cst-teacher-${teacher.code.toLowerCase()}`,
        department: "cst",
        ...teacher
      })),
      ...ME_TEACHERS.map((teacher) => ({
        id: `me-teacher-${teacher.code.toLowerCase()}`,
        department: "mechanical",
        verified: true,
        ...teacher
      }))
    ],
    teacherCatalogInitialized: true,
    subjects: [
      ...CST_SUBJECTS.map((item) => ({ ...item })),
      ...ME_SUBJECTS.map((item) => ({ ...item, department: "mechanical", code: "" }))
    ],
    subjectCatalogInitialized: true,
    lessons: [
      ...CST_SCHEDULE,
      ...ME_SCHEDULE.map((lesson, index) => ({
        ...lesson,
        id: `me-lesson-${lesson.day}-${index + 1}`,
        department: "mechanical",
        classId: ME_CLASS.id,
        slot: Math.max(0, SLOTS.findIndex((slot) => slot.start === lesson.startTime))
      }))
    ],
    recentUpdates: [],
    timetableInitialized: true
  };
}

function migrateLegacyState(old) {
  const state = createDefaultState();
  state.institution = typeof old.institution === "string" && old.institution.trim()
    ? old.institution
    : state.institution;
  const oldClasses = Array.isArray(old.classes) ? old.classes : [];
  const cstClasses = oldClasses
    .filter((item) => item.department === "computer" || item.department === "cse")
    .map((item) => ({
      ...item,
      id: LEGACY_CLASS_MAP[item.id] || item.id,
      department: "computer"
    }))
    .filter((item) => !/^class-computer-[12]-/.test(item.id) &&
      !/(?:1st|2nd)\s*year|year\s*[12]\b/i.test(item.name || ""));
  state.classes = cstClasses.length ? cstClasses : DEFAULT_CLASSES.map((item) => ({ ...item }));
  state.teachers = Array.isArray(old.teachers) ? old.teachers : [];
  state.teacherCatalogInitialized = false;
  const oldLessons = Array.isArray(old.lessons) ? old.lessons : [];
  state.lessons = oldLessons.map((lesson) => {
    const classId = LEGACY_CLASS_MAP[lesson.classId] || lesson.classId;
    return { ...lesson, classId, teacherId: "" };
  });
  state.version = 2;
  return state;
}

function legacyNormalizeCstState(state) {
  state.institution = "The New Horizons Institute of Technology (NHIT)";
  state.departments = DEPARTMENTS.map((item) => ({ ...item }));
  const currentClasses = Array.isArray(state.classes) ? state.classes : [];
  const savedCstClasses = currentClasses
    .filter((item) =>
      item.department === "computer" &&
      !/^class-computer-[12]-/.test(item.id) &&
      !/(?:1st|2nd)\s*year|year\s*[12]\b/i.test(item.name || "")
    )
    .map((item) => ({ ...item, department: "computer" }));
  state.classes = DEFAULT_CLASSES.map((requiredClass) => {
    const existing = savedCstClasses.find((item) =>
      item.id === requiredClass.id ||
      (requiredClass.id.endsWith("-a") && /semester\s*5/i.test(item.name)) ||
      (requiredClass.id.endsWith("-b") && /semester\s*6/i.test(item.name))
    );
    return existing
      ? { ...existing, id: requiredClass.id, name: requiredClass.name, department: "computer" }
      : { ...requiredClass };
  });
  savedCstClasses.forEach((item) => {
    if (!state.classes.some((current) => current.id === item.id) &&
        !["class-computer-3-a", "class-computer-3-b"].includes(item.id)) {
      state.classes.push(item);
    }
  });
  const savedTeachers = Array.isArray(state.teachers) ? state.teachers : [];
  if (state.teacherCatalogInitialized !== true) {
    const teachersByName = new Map(savedTeachers
      .filter((teacher) => teacher.department === "computer")
      .map((teacher) => [(teacher.name || "").trim().toLowerCase(), teacher]));
    state.teachers = DEFAULT_CST_TEACHERS.map((teacher, index) => {
      const savedTeacher = teachersByName.get(teacher.name.toLowerCase());
      return {
        id: savedTeacher?.id || `faculty-computer-${index + 1}`,
        ...teacher,
        ...(savedTeacher || {}),
        department: "computer",
        subject: teacher.subject
      };
    });
    savedTeachers.filter((teacher) =>
      teacher.department === "computer" &&
      !DEFAULT_CST_TEACHERS.some((item) => item.name.toLowerCase() === (teacher.name || "").trim().toLowerCase())
    ).forEach((teacher) => state.teachers.push({ ...teacher, department: "computer" }));
  } else {
    state.teachers = savedTeachers
      .filter((teacher) => teacher.department === "computer")
      .map((teacher) => ({ ...teacher, department: "computer" }));
  }
  const seenTeacherNames = new Set();
  state.teachers = state.teachers.filter((teacher) => {
    const normalizedName = (teacher.name || "").trim().toLowerCase();
    if (!normalizedName || seenTeacherNames.has(normalizedName)) return false;
    seenTeacherNames.add(normalizedName);
    return true;
  });
  state.teacherCatalogInitialized = true;
  state.breaks = state.breaks || {
    morning: { label: "Morning break", start: "10:10", end: "10:30" },
    lunch: { label: "Lunch break", start: "12:10", end: "13:00" }
  };
  const existingSubjects = Array.isArray(state.subjects) ? state.subjects : [];
  state.subjects = CST_SUBJECTS.map((subject) => {
    const existing = existingSubjects.find((item) => item.id === subject.id);
    const assignedTeacher = state.teachers.find((teacher) =>
      teacher.id === existing?.teacherId ||
      (teacher.subject || "").toLowerCase() === subject.name.toLowerCase() ||
      (subject.name === "Internet of Things (IoT)" && (teacher.subject || "").toLowerCase() === "iot")
    );
    return {
      ...subject,
      ...(existing || {}),
      teacherId: assignedTeacher?.id || "",
      teacherName: assignedTeacher?.name || ""
    };
  });
  existingSubjects.forEach((subject) => {
    if (!state.subjects.some((item) => item.id === subject.id)) {
      state.subjects.push({
        ...subject,
        teacherId: state.teachers.some((teacher) => teacher.id === subject.teacherId) ? subject.teacherId : "",
        teacherName: state.teachers.find((teacher) => teacher.id === subject.teacherId)?.name || ""
      });
    }
  });
  const validClassIds = new Set(state.classes.map((item) => item.id));
  const oldClassIdMap = {
    "class-computer-3-a": "class-cst-3-a",
    "class-computer-3-b": "class-cst-3-b"
  };
  state.lessons = (state.lessons || [])
    .map((lesson) => {
      const lessonSubject = (lesson.subject || "").trim().toLowerCase();
      const lessonCode = (lesson.code || "").trim().toLowerCase();
      const teacher = state.teachers.find((item) => item.id === lesson.teacherId) ||
        state.teachers.find((item) => {
          const teacherSubject = (item.subject || "").trim().toLowerCase();
          return teacherSubject === lessonSubject ||
            teacherSubject === lessonCode ||
            (teacherSubject === "iot" && lessonSubject.includes("internet of things"));
        });
      return {
        ...lesson,
        classId: oldClassIdMap[lesson.classId] || lesson.classId,
        teacherId: teacher?.id || ""
      };
    })
    .filter((lesson) => validClassIds.has(lesson.classId));
  return state;
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object") throw new Error("Saved timetable data is incomplete.");
      return normalizeState(parsed);
    }
    const oldMechanicalState = localStorage.getItem(ME_STORAGE_KEY);
    if (oldMechanicalState) {
      const previous = JSON.parse(oldMechanicalState);
      const migrated = createDefaultState();
      migrated.institution = previous.institution || migrated.institution;
      migrated.location = previous.location || migrated.location;
      if (Array.isArray(previous.classes)) {
        const oldMechanicalClass = previous.classes.find((item) => item.department === "mechanical");
        if (oldMechanicalClass) migrated.classes = [
          ...migrated.classes.filter((item) => item.department === "cst"),
          { ...oldMechanicalClass, department: "mechanical" }
        ];
      }
      if (Array.isArray(previous.teachers)) {
        migrated.teachers = [
          ...migrated.teachers.filter((item) => item.department === "cst"),
          ...previous.teachers.map((item) => ({
            ...item,
            code: item.code || item.shortName || "",
            department: "mechanical",
            verified: true
          }))
        ];
      }
      if (Array.isArray(previous.subjects)) {
        migrated.subjects = [
          ...migrated.subjects.filter((item) => item.department === "cst"),
          ...previous.subjects.map((item) => ({
            ...item,
            department: "mechanical",
            abbreviation: item.abbreviation || item.name || "",
            fullName: item.fullName || ""
          }))
        ];
      }
      if (Array.isArray(previous.lessons)) {
        const mechanicalClassId = migrated.classes.find((item) => item.department === "mechanical")?.id || ME_CLASS.id;
        migrated.lessons = [
          ...CST_SCHEDULE,
          ...previous.lessons.map((item, index) => ({
            ...item,
            id: item.id || `migrated-me-lesson-${index + 1}`,
            classId: mechanicalClassId,
            department: "mechanical",
            teacherCodes: item.teacherCodes || "",
            slot: Number.isInteger(item.slot) ? item.slot : Math.max(0, SLOTS.findIndex((slot) => slot.start === item.startTime))
          }))
        ];
      }
      return normalizeState(migrated);
    }
  } catch (error) {
    console.error("Could not load saved college timetable settings.", error);
  }
  return createDefaultState();
}

function normalizeState(saved) {
  const defaults = createDefaultState();
  const savedVersion = Number(saved.version) || 0;
  const state = { ...defaults, ...saved };
  state.institution = typeof state.institution === "string" && state.institution.trim()
    ? state.institution.trim()
    : defaults.institution;
  state.location = typeof state.location === "string" ? state.location : defaults.location;
  const savedDepartments = Array.isArray(state.departments) ? state.departments : [];
  state.departments = [
    ...DEPARTMENTS.map((department) => {
      const savedDepartment = savedDepartments.find((item) => item.id === department.id);
      return {
        ...department,
        ...(savedDepartment || {}),
        course: savedDepartment?.course || department.course || ""
      };
    }),
    ...savedDepartments
      .filter((item) => item && item.id && !DEPARTMENTS.some((department) => department.id === item.id))
      .map((item) => ({ ...item, course: item.course || "" }))
  ];
  state.classes = Array.isArray(state.classes) ? state.classes
    .filter((item) => item && state.departments.some((department) => department.id === item.department))
    .map((item) => ({ ...item }))
    : defaults.classes;
  [CST_CLASS, ME_CLASS].forEach((requiredClass) => {
    if (!state.classes.some((item) => item.id === requiredClass.id)) {
      state.classes.push({ ...requiredClass });
    }
  });
  if (!state.classes.length) state.classes = defaults.classes.map((item) => ({ ...item }));
  state.teachers = Array.isArray(state.teachers) ? state.teachers
    .filter((item) => item && item.code && state.departments.some((department) => department.id === item.department))
    .map((item) => ({ ...item, code: String(item.code).trim().toUpperCase() }))
    : defaults.teachers;
  const seenCodes = new Set();
  state.teachers = state.teachers.filter((teacher) => {
    const key = `${teacher.department}:${teacher.code.toLowerCase()}`;
    if (seenCodes.has(key)) return false;
    seenCodes.add(key);
    return true;
  });
  const defaultSubjects = new Map(defaults.subjects.map((item) =>
    [`${item.department}:${item.abbreviation.toLowerCase()}`, item]
  ));
  state.subjects = (Array.isArray(state.subjects) ? state.subjects : defaults.subjects)
    .filter((item) => item && item.abbreviation &&
      state.departments.some((department) => department.id === item.department))
    .map((item) => {
      const defaultSubject = defaultSubjects.get(`${item.department}:${item.abbreviation.toLowerCase()}`);
      const normalized = { ...defaultSubject, ...item };
      if (savedVersion < 5 && item.department === "mechanical" && !item.teacherCodes) {
        normalized.teacherCodes = defaultSubject?.teacherCodes || "";
      }
      return normalized;
    });
  state.lessons = Array.isArray(state.lessons) && state.timetableInitialized === true
    ? state.lessons
    : defaults.lessons;
  const validClassIds = new Set(state.classes.map((item) => item.id));
  state.lessons = state.lessons.filter((lesson) => lesson && validClassIds.has(lesson.classId))
    .map((lesson, index) => ({
      ...lesson,
      id: lesson.id || `lesson-${index + 1}`,
      department: lesson.department || state.classes.find((item) => item.id === lesson.classId)?.department || "cst",
      teacherCodes: lesson.teacherCodes || "",
      slot: Number.isInteger(lesson.slot) ? lesson.slot : Math.max(0, SLOTS.findIndex((slot) => slot.start === lesson.startTime))
    }));
  state.recentUpdates = Array.isArray(state.recentUpdates) ? state.recentUpdates.slice(0, 10) : [];
  const mechanicalPmIsAssigned = state.lessons.some((lesson) =>
    lesson.department === "mechanical" && String(lesson.teacherCodes).split("/").includes("PM")
  );
  if (mechanicalPmIsAssigned && !state.teachers.some((teacher) =>
    teacher.department === "mechanical" && teacher.code === "PM"
  )) {
    state.teachers.push({
      id: "me-teacher-pm",
      department: "mechanical",
      ...ME_TEACHERS.find((teacher) => teacher.code === "PM")
    });
  }
  state.version = 4;
  state.timetableInitialized = true;
  return state;
}

let state = loadState();
let toastTimer;
let editingId = null;
let editingTeacherId = null;
let editingSubjectId = null;
let apiReady = false;
let apiSyncQueue = Promise.resolve();
let currentWeek = getWeekStart(new Date(2026, 6, 6));
const lessonModal = document.getElementById("lessonModal");
const settingsModal = document.getElementById("settingsModal");
const teacherProfileModal = document.getElementById("teacherProfileModal");
const lessonForm = document.getElementById("lessonForm");
const settingsForm = document.getElementById("settingsForm");

function saveState() {
  try {
    state.teacherCatalogInitialized = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (apiReady) {
      const snapshot = JSON.stringify(state);
      apiSyncQueue = apiSyncQueue.catch(() => {}).then(async () => {
        const response = await fetch("/api/state", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: snapshot
        });
        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          throw new Error(result.error || `Database save failed (${response.status}).`);
        }
      }).catch((error) => {
        apiReady = false;
        console.error("Could not sync timetable changes with the database.", error);
        const status = document.getElementById("backendStatus");
        status.textContent = "Database unavailable · local save";
        status.classList.add("offline");
        showToast("Saved locally, but the database could not be updated.");
      });
    }
    return true;
  } catch (error) {
    console.error("Could not save college timetable settings.", error);
    showToast("Changes could not be saved in this browser.");
    return false;
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

async function initializeApi() {
  const status = document.getElementById("backendStatus");
  const isGitHubPages = location.hostname === "github.io" || location.hostname.endsWith(".github.io");
  if (location.protocol === "file:" || isGitHubPages) {
    status.textContent = isGitHubPages ? "GitHub Pages · browser storage" : "Offline mode · local storage";
    return;
  }
  try {
    const response = await fetch("/api/bootstrap");
    if (!response.ok) throw new Error(`Database bootstrap request failed (${response.status}).`);
    const result = await response.json();
    if (result.initialized && result.state) {
      state = normalizeState(result.state);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
    } else {
      const seedResponse = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      });
      if (!seedResponse.ok) {
        const seedResult = await seedResponse.json().catch(() => ({}));
        throw new Error(seedResult.error || `Database initialization failed (${seedResponse.status}).`);
      }
    }
    apiReady = true;
    status.textContent = `Database connected · ${result.database}`;
    status.classList.remove("offline");
  } catch (error) {
    apiReady = false;
    status.textContent = "Database unavailable · local save";
    status.classList.add("offline");
    console.error("Could not connect to the college database API.", error);
    showToast("Database connection unavailable. Changes are being saved in this browser.");
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getWeekStart(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = monday.getDay();
  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function weekDate(day) {
  const date = new Date(currentWeek);
  date.setDate(currentWeek.getDate() + day - 1);
  return date;
}

function formatDayDate(date) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(date);
}

function departmentFor(id) {
  return state.departments.find((item) => item.id === id);
}

function selectedDepartmentId() {
  return selectedClass()?.department || document.getElementById("departmentSelect").value || "cst";
}

function teacherForCode(code, department) {
  return state.teachers.find((item) =>
    item.department === department && item.code.toLowerCase() === code.toLowerCase()
  );
}

function subjectForLesson(lesson) {
  if (!lesson) return undefined;
  const department = lesson.department || state.classes.find((item) => item.id === lesson.classId)?.department;
  const label = (lesson.subject || "").toLowerCase();
  return state.subjects.find((item) =>
    item.department === department &&
    (item.abbreviation.toLowerCase() === label ||
      label.startsWith(`${item.abbreviation.toLowerCase()} `))
  );
}

function selectedClass() {
  return state.classes.find((item) => item.id === document.getElementById("classSelect").value);
}

function fillSelect(select, items, selected, label, value) {
  select.replaceChildren();
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = value(item);
    option.textContent = label(item);
    select.append(option);
  });
  const chosen = String(selected ?? "");
  if (items.some((item) => value(item) === chosen)) select.value = chosen;
}

function fillDepartmentFilters(preferred) {
  const select = document.getElementById("departmentSelect");
  const selected = preferred || select.value || state.departments[0]?.id;
  fillSelect(select, state.departments, selected, (item) => item.name, (item) => item.id);
  fillClassFilter();
}

function fillClassFilter(preferred) {
  const department = document.getElementById("departmentSelect").value;
  const classes = state.classes.filter((item) => item.department === department);
  const select = document.getElementById("classSelect");
  const selected = preferred || select.value;
  fillSelect(select, classes, selected, (item) => item.name, (item) => item.id);
  if (!classes.length) select.append(new Option("Add a class in settings", ""));
}

function makeHeader(day, date, isToday) {
  const cell = document.createElement("div");
  cell.className = `grid-head${isToday ? " today" : ""}`;
  cell.setAttribute("role", "columnheader");
  const title = document.createElement("span");
  title.textContent = day.toUpperCase();
  const dateLabel = document.createElement("small");
  dateLabel.textContent = formatDayDate(date);
  cell.append(title, dateLabel);
  return cell;
}

function makeBreak(label, time, icon) {
  const row = document.createElement("div");
  row.className = "break-row";
  row.setAttribute("role", "row");
  const iconLabel = document.createElement("span");
  iconLabel.textContent = icon;
  const text = document.createElement("span");
  text.textContent = `${label}  ·  ${time}`;
  row.append(iconLabel, text);
  return row;
}

function makeLessonCard(lesson) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `class-card type-${lesson.type}`;
  card.dataset.lessonId = lesson.id;
  const time = lesson.startTime && lesson.endTime
    ? `${lesson.startTime}–${lesson.endTime}`
    : `${SLOTS[lesson.slot]?.start || ""}${SLOTS[lesson.slot]?.end ? `–${SLOTS[lesson.slot].end}` : ""}`;
  const subjectRecord = subjectForLesson(lesson);
  card.setAttribute("aria-label", `${lesson.subject}${subjectRecord?.fullName ? `, ${subjectRecord.fullName}` : ""}, ${time}. Edit class.`);
  const subject = document.createElement("strong");
  subject.textContent = lesson.subject;
  const details = document.createElement("small");
  const codes = String(lesson.teacherCodes || "").split("/").filter(Boolean);
  details.textContent = `${subjectRecord?.fullName && subjectRecord.fullName.toLowerCase() !== lesson.subject.toLowerCase()
    ? `${subjectRecord.fullName} · `
    : ""}${time}${lesson.category ? ` · ${lesson.category}` : ""}`;
  codes.forEach((code) => {
    const teacher = teacherForCode(code, lesson.department);
    const teacherCode = document.createElement("span");
    teacherCode.className = "teacher-code-link";
    teacherCode.dataset.teacherCode = code;
    teacherCode.tabIndex = 0;
    teacherCode.setAttribute("role", "button");
    teacherCode.setAttribute("aria-label", teacher
      ? `${code}: ${teacher.name}, ${teacher.designation}. Show teacher details`
      : `${code}: teacher record not found`);
    teacherCode.textContent = `${code}${teacher
      ? ` · ${teacher.name || "Name not supplied"}`
      : " · unlisted"}`;
    details.append(document.createTextNode(" "), teacherCode);
  });
  const location = document.createElement("span");
  location.className = "card-room";
  location.textContent = `⌖ ${lesson.room || "Room to be assigned"}`;
  card.append(subject, details, location);
  return card;
}

function makeEmptySlot(day, slot) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "empty-slot";
  button.dataset.day = String(day);
  button.dataset.slot = String(slot);
  button.textContent = "+";
  button.setAttribute("aria-label", `Add class on ${DAYS[day - 1].name} at ${SLOTS[slot].start}`);
  return button;
}

function renderTimetable() {
  const grid = document.getElementById("timetableGrid");
  const classItem = selectedClass();
  const selectedDay = document.getElementById("daySelect").value;
  const days = selectedDay === "all" ? DAYS : DAYS.filter((day) => String(day.index) === selectedDay);
  grid.style.gridTemplateColumns = `90px repeat(${days.length}, minmax(${days.length === 1 ? 250 : 120}px, 1fr))`;
  grid.replaceChildren();
  const timeHeading = document.createElement("div");
  timeHeading.className = "grid-head";
  timeHeading.setAttribute("role", "columnheader");
  timeHeading.textContent = "TIME";
  grid.append(timeHeading);
  const today = new Date();
  days.forEach((day) => {
    const date = weekDate(day.index);
    grid.append(makeHeader(day.name, date, date.toDateString() === today.toDateString()));
  });

  const lessons = classItem ? state.lessons.filter((item) => item.classId === classItem.id) : [];
  SLOTS.forEach((slot, slotIndex) => {
    const time = document.createElement("div");
    time.className = "time-cell";
    time.setAttribute("role", "rowheader");
    const range = document.createElement("span");
    range.textContent = `${slot.start} – ${slot.end}`;
    const period = document.createElement("small");
    period.textContent = slot.label;
    time.append(range, period);
    grid.append(time);
    days.forEach((day) => {
      const cell = document.createElement("div");
      cell.className = `schedule-cell${weekDate(day.index).toDateString() === today.toDateString() ? " today" : ""}`;
      cell.setAttribute("role", "cell");
      const lesson = lessons.find((item) => item.day === day.index && item.slot === slotIndex);
      const slotStart = slot.start.split(":").map(Number).reduce((hours, value, index) =>
        index === 0 ? value * 60 : hours + value
      , 0);
      const occupied = lessons.some((item) => {
        const startParts = (item.startTime || SLOTS[item.slot]?.start || "00:00").split(":").map(Number);
        const endParts = (item.endTime || SLOTS[item.slot]?.end || "00:00").split(":").map(Number);
        const startMinute = startParts[0] * 60 + startParts[1];
        const endMinute = endParts[0] * 60 + endParts[1];
        return startMinute < slotStart && slotStart < endMinute;
      });
      cell.append(lesson ? makeLessonCard(lesson) : occupied
        ? Object.assign(document.createElement("div"), { className: "occupied-slot" })
        : makeEmptySlot(day.index, slotIndex));
      grid.append(cell);
    });
  });
  renderWeekLabel();
  updateSummary();
}

function renderWeekLabel() {
  const first = weekDate(1);
  const last = weekDate(5);
  const firstMonth = new Intl.DateTimeFormat("en", { month: "short" }).format(first);
  const lastMonthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(last);
  const sameMonth = first.getMonth() === last.getMonth() && first.getFullYear() === last.getFullYear();
  document.getElementById("weekLabel").textContent = sameMonth
    ? `${new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(last)} · ${first.getDate()}–${last.getDate()}`
    : `${firstMonth} ${first.getDate()} – ${lastMonthYear} ${last.getDate()}`;
}

function clockLabel(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  return `${String(hours % 12 || 12).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function updateSummary() {
  renderDashboard();
}

function renderAll() {
  fillDepartmentFilters();
  renderTimetable();
  renderDepartmentCards();
  renderSpecialSessions();
  renderTeacherDirectory();
  fillTeacherScheduleOptions();
  renderTeacherTimetable();
  renderDashboard();
  renderAssistantWelcome();
  document.getElementById("collegeHeading").textContent = state.institution;
  document.getElementById("footerCollege").textContent = state.institution;
  document.querySelector(".brand-copy strong").textContent = "The New Horizons Institute of Technology";
  document.title = `Class timetable | ${state.institution}`;
  const department = departmentFor(selectedDepartmentId());
  document.getElementById("departmentKicker").textContent =
    `${department?.short || ""} · ${department?.academicYear || "Department"}`;
  document.getElementById("teacherDirectoryTitle").textContent = `${department?.short || ""} teachers`;
  document.getElementById("subjectSettingsTitle").textContent = `${department?.short || ""} subjects`;
  const departmentDetails = department
    ? [department.course || department.name, department.academicYear, department.semester, department.routine, "Monday to Friday"]
      .filter(Boolean).join(" · ")
    : "";
  document.getElementById("departmentSummary").textContent = departmentDetails;
  const title = document.querySelector(".page-intro h1");
  if (title && department) title.firstChild.textContent =
    `${department.short} ${department.academicYear || ""} timetable`.replace(/\s+/g, " ").trim();
  document.querySelector(".page-intro p").textContent = departmentDetails;
  document.getElementById("academicYear").textContent = department
    ? `${department.short} · ${department.academicYear || ""}`
    : "";
  document.querySelector(".term-card small").textContent =
    [department?.semester, department?.routine].filter(Boolean).join(" · ");
}

function teacherSubjects(teacher) {
  const assigned = state.subjects.filter((subject) =>
    subject.department === teacher.department &&
    String(subject.teacherCodes || "").split("/").includes(teacher.code)
  ).map((subject) => subject.fullName || subject.abbreviation);
  state.lessons.filter((lesson) =>
    lesson.department === teacher.department &&
    String(lesson.teacherCodes || "").split("/").includes(teacher.code)
  ).forEach((lesson) => assigned.push(subjectForLesson(lesson)?.fullName || lesson.subject));
  if (teacher.subject) assigned.unshift(...String(teacher.subject).split(",").map((item) => item.trim()));
  return [...new Set(assigned.filter(Boolean))];
}

function renderTeacherDirectory() {
  const rows = document.getElementById("teacherDirectoryRows");
  if (!rows) return;
  const departmentFilter = document.getElementById("teacherDepartmentFilter");
  const designationFilter = document.getElementById("teacherDesignationFilter");
  const subjectFilter = document.getElementById("teacherSubjectFilter");
  const selectedDepartment = departmentFilter.value;
  const selectedDesignation = designationFilter.value;
  const selectedSubject = subjectFilter.value;
  const selectedSearch = document.getElementById("teacherSearch").value.trim().toLowerCase();
  fillSelect(departmentFilter, [{ id: "", name: "All departments" }, ...state.departments],
    selectedDepartment, (item) => item.name, (item) => item.id);
  const designations = [...new Set(state.teachers.map((teacher) => teacher.designation).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  fillSelect(designationFilter, [{ name: "All designations" }, ...designations.map((name) => ({ name }))],
    selectedDesignation, (item) => item.name, (item) => item.name === "All designations" ? "" : item.name);
  const subjects = [...new Set(state.subjects.map((subject) => subject.fullName || subject.abbreviation))]
    .sort((a, b) => a.localeCompare(b));
  fillSelect(subjectFilter, [{ name: "All subjects" }, ...subjects.map((name) => ({ name }))],
    selectedSubject, (item) => item.name, (item) => item.name === "All subjects" ? "" : item.name);

  rows.replaceChildren();
  const matches = state.teachers.filter((teacher) => {
    const assigned = teacherSubjects(teacher);
    const departmentName = departmentFor(teacher.department)?.name || "";
    return (!selectedDepartment || teacher.department === selectedDepartment) &&
      (!selectedDesignation || teacher.designation === selectedDesignation) &&
      (!selectedSubject || assigned.some((subject) => subject.toLowerCase() === selectedSubject.toLowerCase())) &&
      (!selectedSearch || `${teacher.code} ${teacher.name} ${teacher.designation} ${departmentName} ${assigned.join(" ")}`
        .toLowerCase().includes(selectedSearch));
  }).sort((a, b) =>
    (departmentFor(a.department)?.short || "").localeCompare(departmentFor(b.department)?.short || "") ||
    (a.name || a.code).localeCompare(b.name || b.code)
  );

  matches.forEach((teacher) => {
    const row = document.createElement("tr");
    const code = document.createElement("td");
    code.className = "teacher-code-cell";
    code.textContent = teacher.code;
    const nameCell = document.createElement("td");
    const nameButton = document.createElement("button");
    nameButton.type = "button";
    nameButton.className = "teacher-name-button";
    nameButton.dataset.profileTeacher = teacher.id;
    nameButton.textContent = teacher.name || `Name not supplied (${teacher.code})`;
    nameCell.append(nameButton);
    const designation = document.createElement("td");
    designation.textContent = teacher.designation || "Details not supplied";
    const department = document.createElement("td");
    department.textContent = departmentFor(teacher.department)?.name || teacher.department;
    const subject = document.createElement("td");
    subject.textContent = teacherSubjects(teacher).join(", ") || "No subject assigned";
    const actions = document.createElement("td");
    const actionGroup = document.createElement("div");
    actionGroup.className = "table-actions";
    const view = document.createElement("button");
    view.type = "button";
    view.className = "button button-outline";
    view.dataset.profileTeacher = teacher.id;
    view.textContent = "Profile";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "button button-outline";
    edit.dataset.editDirectoryTeacher = teacher.id;
    edit.textContent = "Edit";
    actionGroup.append(view, edit);
    actions.append(actionGroup);
    row.append(code, nameCell, designation, department, subject, actions);
    rows.append(row);
  });
  document.getElementById("teacherDirectoryCount").textContent =
    `${matches.length} teacher ${matches.length === 1 ? "record" : "records"} shown · unverified codes are listed separately`;
}

function fillTeacherScheduleOptions() {
  const select = document.getElementById("teacherScheduleSelect");
  if (!select) return;
  const selected = select.value;
  fillSelect(select, state.teachers, selected, (teacher) =>
    `${teacher.name || "Name not supplied"} (${teacher.code}) · ${departmentFor(teacher.department)?.short || ""}`,
  (teacher) => teacher.id);
}

function renderTeacherTimetable() {
  const rows = document.getElementById("teacherScheduleRows");
  if (!rows) return;
  rows.replaceChildren();
  const teacher = state.teachers.find((item) =>
    item.id === document.getElementById("teacherScheduleSelect").value
  );
  if (!teacher) {
    document.getElementById("teacherScheduleSummary").textContent = "Select a teacher to view their weekly schedule.";
    return;
  }
  const lessons = state.lessons.filter((lesson) =>
    lesson.department === teacher.department &&
    String(lesson.teacherCodes || "").split("/").includes(teacher.code)
  ).sort((a, b) => a.day - b.day || a.startTime.localeCompare(b.startTime));
  lessons.forEach((lesson) => {
    const row = document.createElement("tr");
    const values = [
      DAYS.find((day) => day.index === lesson.day)?.name || "",
      `${lesson.startTime}–${lesson.endTime}`,
      state.classes.find((item) => item.id === lesson.classId)?.name || "",
      `${lesson.subject}${subjectForLesson(lesson)?.fullName ? ` · ${subjectForLesson(lesson).fullName}` : ""}`,
      lesson.type
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    rows.append(row);
  });
  document.getElementById("teacherScheduleSummary").textContent =
    `${teacher.name || `Unverified teacher ${teacher.code}`} · ${departmentFor(teacher.department)?.name || ""} · ${lessons.length} weekly sessions`;
}

function renderDashboard() {
  const verifiedTeachers = state.teachers.filter((teacher) =>
    teacher.verified !== false && Boolean(teacher.name.trim())
  );
  const countVerified = (departmentId) => verifiedTeachers.filter((teacher) => teacher.department === departmentId).length;
  document.getElementById("totalTeachers").innerHTML = `${verifiedTeachers.length} <em>verified</em>`;
  document.getElementById("totalDepartments").innerHTML = `${state.departments.length} <em>departments</em>`;
  document.getElementById("cstTeacherCount").innerHTML = `${countVerified("cst")} <em>teachers</em>`;
  document.getElementById("mechanicalTeacherCount").innerHTML = `${countVerified("mechanical")} <em>teachers</em>`;
  document.getElementById("totalSubjects").innerHTML = `${state.subjects.length} <em>subjects</em>`;

  const now = new Date();
  const todayIndex = now.getDay() || 7;
  const parseStart = (lesson) => {
    const [hour, minute] = lesson.startTime.split(":").map(Number);
    return hour * 60 + minute;
  };
  const currentMinute = now.getHours() * 60 + now.getMinutes();
  const isClassSession = (lesson) => !["break", "free"].includes(lesson.type);
  const todays = state.lessons.filter((lesson) => lesson.day === todayIndex && isClassSession(lesson));
  document.getElementById("todayClasses").innerHTML = `${todays.length} <em>sessions</em>`;
  const upcoming = state.lessons.filter((lesson) => {
    if (!isClassSession(lesson)) return false;
    const daysAhead = (lesson.day - todayIndex + 7) % 7;
    return daysAhead > 0 || parseStart(lesson) >= currentMinute;
  }).map((lesson) => ({
    lesson,
    daysAhead: (lesson.day - todayIndex + 7) % 7
  })).sort((a, b) =>
    a.daysAhead - b.daysAhead ||
    a.lesson.startTime.localeCompare(b.lesson.startTime)
  ).slice(0, 5);
  document.getElementById("upcomingClasses").innerHTML = `${upcoming.length} <em>next sessions</em>`;

  const departmentStats = document.getElementById("departmentStats");
  departmentStats.replaceChildren();
  state.departments.forEach((department) => {
    const count = countVerified(department.id);
    const row = document.createElement("div");
    row.className = "department-stat-row";
    const label = document.createElement("span");
    label.textContent = department.short;
    const bar = document.createElement("span");
    bar.className = "department-stat-bar";
    const fill = document.createElement("i");
    fill.style.width = `${verifiedTeachers.length ? count / verifiedTeachers.length * 100 : 0}%`;
    bar.append(fill);
    const value = document.createElement("strong");
    value.textContent = `${count} teachers`;
    row.append(label, bar, value);
    departmentStats.append(row);
  });

  const upcomingList = document.getElementById("upcomingClassList");
  upcomingList.replaceChildren();
  if (upcoming.length) {
    upcoming.forEach(({ lesson, daysAhead }) => {
      const item = document.createElement("div");
      item.className = "activity-item";
      const title = document.createElement("strong");
      const classItem = state.classes.find((candidate) => candidate.id === lesson.classId);
      title.textContent = `${daysAhead === 0 ? "Today" : DAYS[lesson.day - 1].short} · ${lesson.subject}`;
      const details = document.createElement("small");
      details.textContent = `${lesson.startTime}–${lesson.endTime} · ${departmentFor(lesson.department)?.short || ""} · ${classItem?.name || ""}`;
      item.append(title, details);
      upcomingList.append(item);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "activity-empty";
    empty.textContent = "No upcoming weekday sessions are listed.";
    upcomingList.append(empty);
  }

  const recent = Array.isArray(state.recentUpdates) ? state.recentUpdates.slice(0, 5) : [];
  document.getElementById("recentUpdatesCount").innerHTML = `${recent.length} <em>changes</em>`;
  const recentList = document.getElementById("recentUpdatesList");
  recentList.replaceChildren();
  if (recent.length) {
    recent.forEach((update) => {
      const item = document.createElement("div");
      item.className = "activity-item";
      const message = document.createElement("strong");
      message.textContent = update.message;
      const timestamp = document.createElement("small");
      const date = new Date(update.timestamp);
      timestamp.textContent = Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
      item.append(message, timestamp);
      recentList.append(item);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "activity-empty";
    empty.textContent = "No recent changes recorded.";
    recentList.append(empty);
  }
  const summary = document.getElementById("reportSummary");
  if (summary) {
    summary.replaceChildren();
    [
      `${verifiedTeachers.length} verified teachers`,
      `${state.teachers.length - verifiedTeachers.length} unverified codes`,
      `${state.subjects.length} subjects`,
      `${state.lessons.length} timetable entries`
    ].forEach((text) => {
      const item = document.createElement("span");
      item.textContent = text;
      summary.append(item);
    });
  }
}

function recordRecentUpdate(message) {
  state.recentUpdates = Array.isArray(state.recentUpdates) ? state.recentUpdates : [];
  state.recentUpdates.unshift({
    id: makeId("update"),
    message,
    timestamp: new Date().toISOString()
  });
  state.recentUpdates = state.recentUpdates.slice(0, 10);
}

async function openTeacherProfile(teacher) {
  const content = document.getElementById("teacherProfileContent");
  content.textContent = "Loading teacher details…";
  document.getElementById("teacherProfileTitle").textContent = `${teacher.name || teacher.code} (${teacher.code})`;
  document.getElementById("teacherProfileSubtitle").textContent =
    departmentFor(teacher.department)?.name || "Teacher profile";
  openModal(teacherProfileModal);
  let profile = teacher;
  if (apiReady) {
    try {
      const response = await fetch(`/api/teachers/${encodeURIComponent(teacher.id)}`);
      if (!response.ok) throw new Error(`Teacher profile request failed (${response.status}).`);
      profile = await response.json();
    } catch (error) {
      console.error("Could not retrieve teacher profile from the database.", error);
      showToast("Could not refresh the teacher profile from the database.");
    }
  }
  content.replaceChildren();
  const summary = document.createElement("div");
  summary.className = "profile-summary";
  const avatar = document.createElement("span");
  avatar.className = "profile-avatar";
  avatar.textContent = profile.code;
  const identity = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = profile.name || `Name not supplied (${profile.code})`;
  const details = document.createElement("small");
  details.textContent = `${profile.designation || "Designation not supplied"} · ${profile.departmentName || departmentFor(profile.department)?.name || ""}`;
  identity.append(name, details);
  summary.append(avatar, identity);
  const subjectInfo = document.createElement("div");
  subjectInfo.className = "profile-subjects";
  const assignedSubjects = profile.subjects || teacherSubjects(profile);
  subjectInfo.textContent = `Assigned subjects: ${assignedSubjects.join(", ") || "No subject assignment recorded."}`;
  const heading = document.createElement("strong");
  heading.className = "profile-schedule-heading";
  heading.textContent = "WEEKLY SCHEDULE";
  const schedule = document.createElement("div");
  schedule.className = "profile-schedule";
  const entries = profile.schedule || state.lessons.filter((lesson) =>
    lesson.department === profile.department &&
    String(lesson.teacherCodes || "").split("/").includes(profile.code)
  ).sort((a, b) => a.day - b.day || a.startTime.localeCompare(b.startTime));
  if (entries.length) {
    entries.forEach((lesson) => {
      const row = document.createElement("div");
      row.className = "profile-schedule-row";
      const day = document.createElement("strong");
      day.textContent = DAYS[lesson.day - 1]?.name || "";
      const time = document.createElement("span");
      time.textContent = `${lesson.startTime}–${lesson.endTime}`;
      const subject = document.createElement("span");
      subject.textContent = `${lesson.subject}${state.classes.find((item) => item.id === lesson.classId)?.name
        ? ` · ${state.classes.find((item) => item.id === lesson.classId).name}`
        : ""}`;
      row.append(day, time, subject);
      schedule.append(row);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "activity-empty";
    empty.textContent = "No timetable sessions are assigned.";
    schedule.append(empty);
  }
  content.append(summary, subjectInfo, heading, schedule);
}

function renderGlobalSearch() {
  const input = document.getElementById("globalSearchInput");
  const results = document.getElementById("globalSearchResults");
  if (!input || !results) return;
  const query = input.value.trim().toLowerCase();
  results.replaceChildren();
  if (query.length < 2) {
    results.hidden = true;
    return;
  }
  const matches = [];
  state.teachers.forEach((teacher) => {
    const department = departmentFor(teacher.department);
    const subjects = teacherSubjects(teacher);
    if (`${teacher.name} ${teacher.code} ${teacher.designation} ${department?.name || ""} ${subjects.join(" ")}`
      .toLowerCase().includes(query)) {
      matches.push({ type: "teacher", id: teacher.id, title: `${teacher.name || "Unverified teacher"} (${teacher.code})`, detail: `${department?.short || ""} · ${subjects.join(", ")}` });
    }
  });
  state.subjects.forEach((subject) => {
    if (`${subject.abbreviation} ${subject.fullName}`.toLowerCase().includes(query)) {
      matches.push({
        type: "subject",
        id: subject.id,
        department: subject.department,
        title: subject.fullName || subject.abbreviation,
        detail: `${departmentFor(subject.department)?.short || ""} · ${subject.abbreviation}`
      });
    }
  });
  state.departments.forEach((department) => {
    if (`${department.name} ${department.short}`.toLowerCase().includes(query)) {
      matches.push({ type: "department", id: department.id, title: department.name, detail: department.short });
    }
  });
  state.classes.forEach((classItem) => {
    if (classItem.name.toLowerCase().includes(query)) {
      matches.push({ type: "class", id: classItem.id, department: classItem.department, title: classItem.name, detail: departmentFor(classItem.department)?.short || "" });
    }
  });
  state.lessons.forEach((lesson) => {
    const teacherNames = String(lesson.teacherCodes || "").split("/")
      .map((code) => teacherForCode(code, lesson.department)?.name || "")
      .join(" ");
    if (`${lesson.subject} ${subjectForLesson(lesson)?.fullName || ""} ${teacherNames}`
      .toLowerCase().includes(query)) {
      matches.push({
        type: "lesson",
        id: lesson.id,
        department: lesson.department,
        classId: lesson.classId,
        day: lesson.day,
        title: `${DAYS[lesson.day - 1]?.name || ""} · ${lesson.subject}`,
        detail: `${lesson.startTime}–${lesson.endTime} · ${departmentFor(lesson.department)?.short || ""}`
      });
    }
  });
  const unique = [...new Map(matches.map((item) => [`${item.type}:${item.id}`, item])).values()].slice(0, 15);
  if (!unique.length) {
    const empty = document.createElement("div");
    empty.className = "global-search-empty";
    empty.textContent = "No matching teachers, subjects, departments, or classes.";
    results.append(empty);
  } else {
    unique.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.searchType = item.type;
      button.dataset.searchId = item.id;
      if (item.department) button.dataset.department = item.department;
      if (item.classId) button.dataset.classId = item.classId;
      if (item.day) button.dataset.day = String(item.day);
      const title = document.createElement("strong");
      title.textContent = item.title;
      const detail = document.createElement("small");
      detail.textContent = `${item.type} · ${item.detail}`;
      button.append(title, detail);
      results.append(button);
    });
  }
  results.hidden = false;
}

function exportTeacherRecords() {
  const headers = ["Teacher code", "Teacher name", "Designation", "Department", "Subjects", "Verified"];
  const rows = state.teachers.map((teacher) => [
    teacher.code,
    teacher.name || "",
    teacher.designation || "",
    departmentFor(teacher.department)?.name || teacher.department,
    teacherSubjects(teacher).join("; "),
    teacher.verified === false ? "No" : "Yes"
  ]);
  const csv = [headers, ...rows].map((row) =>
    row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
  ).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "nhit-teacher-directory.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  showToast("Teacher records exported to CSV.");
}

function renderDepartmentCards() {
  const subjectContainer = document.getElementById("subjectCards");
  const teacherContainer = document.getElementById("teacherCards");
  if (!subjectContainer || !teacherContainer) return;
  const department = selectedDepartmentId();
  subjectContainer.replaceChildren();
  teacherContainer.replaceChildren();

  (state.subjects || []).filter((item) => item.department === department).forEach((subject) => {
    const card = document.createElement("article");
    card.className = "info-card";
    const name = document.createElement("strong");
    name.textContent = subject.fullName || subject.abbreviation;
    const detail = document.createElement("small");
    detail.textContent = `${subject.abbreviation}${subject.code ? ` · ${subject.code}` : ""}`;
    const assigned = document.createElement("span");
    const assignedCodes = subject.teacherCodes || [...new Set(state.lessons.filter((lesson) =>
      lesson.department === department &&
      lesson.subject.toLowerCase().includes(subject.abbreviation.toLowerCase())
    ).flatMap((lesson) => String(lesson.teacherCodes || "").split("/").filter(Boolean)))].join("/");
    assigned.textContent = assignedCodes
      ? assignedCodes.split("/").map((code) => {
        const teacher = teacherForCode(code, department);
        return teacher?.name ? `${teacher.name} (${code})` : `${code} · details not supplied`;
      }).join(", ")
      : "No teacher assigned";
    card.append(name, detail, assigned);
    subjectContainer.append(card);
  });

  (state.teachers || []).filter((item) => item.department === department).forEach((teacher) => {
    const card = document.createElement("article");
    card.className = "info-card teacher-card";
    const avatar = document.createElement("span");
    avatar.className = "profile-avatar";
    avatar.textContent = teacher.code;
    const copy = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = teacher.name || `Name not supplied (${teacher.code})`;
    const detail = document.createElement("small");
    detail.textContent = `${teacher.designation || (teacher.verified === false ? "Unverified details" : "Designation not supplied")} · ${teacher.code}`;
    const subject = document.createElement("span");
    const assignedSubjects = state.subjects.filter((item) =>
      item.department === department && String(item.teacherCodes || "").split("/").includes(teacher.code)
    ).map((item) => item.fullName || item.abbreviation);
    state.lessons.filter((lesson) => lesson.department === department &&
      String(lesson.teacherCodes || "").split("/").includes(teacher.code))
      .forEach((lesson) => assignedSubjects.push(subjectForLesson(lesson)?.fullName || lesson.subject));
    if (teacher.subject) assignedSubjects.unshift(teacher.subject);
    subject.textContent = [...new Set(assignedSubjects)].join(", ") || "No subject assigned";
    copy.append(name, detail, subject);
    card.append(avatar, copy);
    teacherContainer.append(card);
  });
  if (!(state.teachers || []).some((item) => item.department === department)) {
    const empty = document.createElement("article");
    empty.className = "info-card";
    empty.textContent = `No ${departmentFor(department)?.short || ""} teachers are currently listed.`;
    teacherContainer.append(empty);
  }
}

function makeSessionCard(lesson) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `info-card session-card type-${lesson.type}`;
  card.dataset.lessonId = lesson.id;
  const title = document.createElement("strong");
  title.textContent = lesson.groupName || lesson.subject;
  const time = document.createElement("small");
  time.textContent = `${DAYS[lesson.day - 1]?.name || ""} · ${lesson.startTime}–${lesson.endTime}`;
  const teachers = document.createElement("span");
  teachers.textContent = String(lesson.teacherCodes || "").split("/").filter(Boolean).map((code) => {
    const teacher = teacherForCode(code, lesson.department);
    return teacher?.name ? `${teacher.name} (${code})` : `${code} · details not supplied`;
  }).join(", ") || "No teacher assigned";
  card.append(title, time, teachers);
  return card;
}

function renderSpecialSessions() {
  const department = selectedDepartmentId();
  const lessons = state.lessons.filter((item) => item.department === department);
  [
    ["labCards", lessons.filter((item) => item.type === "lab"), "No laboratory sessions listed."],
    ["projectCards", lessons.filter((item) => item.type === "project"), "No project groups listed."],
    ["specialClassCards", lessons.filter((item) => item.type === "special"), "No special classes listed."]
  ].forEach(([containerId, sessions, emptyText]) => {
    const container = document.getElementById(containerId);
    container.replaceChildren();
    if (sessions.length) sessions.forEach((lesson) => container.append(makeSessionCard(lesson)));
    else {
      const empty = document.createElement("article");
      empty.className = "info-card";
      empty.textContent = emptyText;
      container.append(empty);
    }
  });
}

function renderAssistantWelcome() {
  const chat = document.getElementById("assistantChat");
  if (!chat) return;
  chat.innerHTML = '<div class="assistant-message"><strong>NHIT Assistant</strong><p>Ask about CST teachers, subjects, project groups, labs, or the timetable.</p></div>';
}

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function fillTeacherOptions(select, department, selected) {
  const teachers = state.teachers.filter((item) => item.department === department);
  fillSelect(select, teachers, selected, (item) => item.name, (item) => item.id);
  if (!teachers.length) select.append(new Option("Add a teacher in settings", ""));
}

function fillLessonSubjectOptions() {
  const options = document.getElementById("lessonSubjectOptions");
  options.replaceChildren();
  const department = selectedClass()?.department || "cst";
  (state.subjects || []).filter((item) => item.department === department).forEach((subject) => {
    const option = document.createElement("option");
    option.value = subject.abbreviation;
    options.append(option);
  });
}

function assignTeacherForLessonSubject() {
  const abbreviation = lessonForm.elements.subject.value.trim().toLowerCase();
  const subject = state.subjects.find((item) =>
    item.department === selectedClass()?.department &&
    (item.abbreviation.toLowerCase() === abbreviation ||
      (item.fullName && item.fullName.toLowerCase() === abbreviation))
  );
  lessonForm.elements.teacherCodes.value = subject?.teacherCodes || "";
  lessonForm.elements.code.value = subject?.code || "";
}

function openLessonEditor(lesson, day, slot) {
  editingId = lesson?.id || null;
  lessonForm.reset();
  fillLessonSubjectOptions();
  const classItem = selectedClass();
  fillSelect(
    lessonForm.elements.slot,
    SLOTS.map((item, index) => ({ ...item, index })),
    lesson?.slot ?? slot ?? 0,
    (item) => `${item.start}–${item.end} · ${item.label}`,
    (item) => String(item.index)
  );
  lessonForm.elements.subject.value = lesson?.subject || "";
  lessonForm.elements.code.value = lesson?.code || "";
  lessonForm.elements.teacherCodes.value = lesson?.teacherCodes || "";
  lessonForm.elements.groupName.value = lesson?.groupName || lesson?.category || "";
  lessonForm.elements.room.value = lesson?.room || "";
  lessonForm.elements.startTime.value = lesson?.startTime || SLOTS[lesson?.slot ?? slot ?? 0]?.start || "";
  lessonForm.elements.endTime.value = lesson?.endTime || SLOTS[lesson?.slot ?? slot ?? 0]?.end || "";
  lessonForm.elements.type.value = lesson?.type || "lecture";
  lessonForm.elements.day.value = String(lesson?.day ?? day ?? 1);
  document.getElementById("lessonModalTitle").textContent = editingId ? "Edit class" : "Add a class";
  document.getElementById("deleteLessonButton").hidden = !editingId;
  openModal(lessonModal);
  lessonForm.elements.subject.focus();
}

function makeListRow(name, subtitle, id, dataAttribute) {
  const row = document.createElement("div");
  row.className = "list-row";
  const mark = document.createElement("i");
  mark.className = "dept-mark";
  const title = document.createElement("span");
  title.textContent = name;
  row.append(mark, title);
  if (subtitle) {
    const detail = document.createElement("small");
    detail.textContent = subtitle;
    row.append(detail);
  }
  if (id) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${name}`);
    remove.dataset[dataAttribute] = id;
    row.append(remove);
  }
  return row;
}

function makeTeacherRow(teacher) {
  const row = makeListRow(
    teacher.name || `Name not supplied (${teacher.code})`,
    `${teacher.code} · ${teacher.designation || "Details not supplied"}`,
    teacher.id,
    "removeTeacher"
  );
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "remove-item";
  edit.textContent = "✎";
  edit.setAttribute("aria-label", `Edit ${teacher.name || teacher.code}`);
  edit.dataset.editTeacher = teacher.id;
  row.insertBefore(edit, row.lastElementChild);
  return row;
}

function makeSubjectRow(subject) {
  const row = makeListRow(
    subject.fullName || subject.abbreviation,
    `${subject.abbreviation}${subject.code ? ` · ${subject.code}` : ""}${subject.teacherCodes ? ` · ${subject.teacherCodes}` : ""}`,
    subject.id,
    "removeSubject"
  );
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "remove-item";
  edit.textContent = "✎";
  edit.setAttribute("aria-label", `Edit ${subject.fullName || subject.abbreviation}`);
  edit.dataset.editSubject = subject.id;
  row.insertBefore(edit, row.lastElementChild);
  return row;
}

function renderSettingsLists() {
  const departmentSelect = document.getElementById("classDepartment");
  const teacherDepartment = document.getElementById("teacherDepartment");
  const profileDepartment = document.getElementById("profileDepartment");
  const selectedDept = departmentSelect.value;
  const selectedTeacherDept = teacherDepartment.value;
  const selectedProfileDept = profileDepartment.value || selectedDepartmentId();
  fillSelect(departmentSelect, state.departments, selectedDept, (item) => item.name, (item) => item.id);
  fillSelect(teacherDepartment, state.departments, selectedTeacherDept, (item) => item.name, (item) => item.id);
  fillSelect(profileDepartment, state.departments, selectedProfileDept, (item) => `${item.short} · ${item.name}`, (item) => item.id);
  const departments = document.getElementById("departmentList");
  departments.replaceChildren();
  state.departments.forEach((item) => departments.append(makeListRow(item.name, item.short, item.id, "removeDepartment")));
  const classes = document.getElementById("classList");
  classes.replaceChildren();
  state.classes.forEach((item) => classes.append(makeListRow(item.name, departmentFor(item.department)?.short || "Custom", item.id, "removeClass")));
  const teachers = document.getElementById("teacherList");
  teachers.replaceChildren();
  state.teachers.filter((item) => item.department === profileDepartment.value)
    .forEach((item) => teachers.append(makeTeacherRow(item)));
  const subjects = document.getElementById("subjectList");
  if (subjects) {
    subjects.replaceChildren();
    (state.subjects || []).filter((item) => item.department === profileDepartment.value)
      .forEach((item) => subjects.append(makeSubjectRow(item)));
  }
  document.getElementById("settingsDepartmentCount").textContent = state.departments.length;
  document.getElementById("settingsClassCount").textContent = state.classes.length;
  document.getElementById("settingsTeacherCount").textContent =
    state.teachers.filter((item) => item.department === profileDepartment.value).length;
  if (document.getElementById("settingsSubjectCount")) {
    document.getElementById("settingsSubjectCount").textContent =
      (state.subjects || []).filter((item) => item.department === profileDepartment.value).length;
  }
}

function loadDepartmentProfile() {
  const department = departmentFor(document.getElementById("profileDepartment").value);
  settingsForm.elements.academicYear.value = department?.academicYear || "";
  settingsForm.elements.semester.value = department?.semester || "";
  settingsForm.elements.routine.value = department?.routine || "";
}

function openSettings(section) {
  editingTeacherId = null;
  editingSubjectId = null;
  document.getElementById("addTeacherButton").textContent = "+ Add teacher";
  document.getElementById("addSubjectButton").textContent = "+ Add / update subject";
  settingsForm.elements.newTeacher.value = "";
  settingsForm.elements.teacherShortName.value = "";
  settingsForm.elements.teacherDesignation.value = "";
  settingsForm.elements.newSubject.value = "";
  settingsForm.elements.subjectCode.value = "";
  settingsForm.elements.subjectFullName.value = "";
  settingsForm.elements.subjectTeachers.value = "";
  settingsForm.elements.institution.value = state.institution;
  document.getElementById("profileDepartment").value = selectedDepartmentId();
  renderSettingsLists();
  document.getElementById("teacherDepartment").value = document.getElementById("profileDepartment").value;
  loadDepartmentProfile();
  openModal(settingsModal);
  const target = section === "faculty" ? document.getElementById("teacherList")
    : section === "departments" ? document.getElementById("departmentList")
      : section === "classes" ? document.getElementById("classList")
        : section === "subjects" ? document.getElementById("subjectList") : null;
  if (target) target.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function exportTimetable() {
  const classItem = selectedClass();
  if (!classItem) {
    showToast("Add a class before exporting its timetable.");
    return;
  }
  const rows = [
    ["College", state.institution],
    ["Department", departmentFor(classItem.department)?.name || ""],
    ["Class", classItem.name],
    [],
    ["Day", "Time", "Subject", "Verified full name", "Subject code", "Teacher codes", "Teacher names", "Room", "Session type"]
  ];
  const filter = document.getElementById("daySelect").value;
  const days = filter === "all" ? DAYS : DAYS.filter((day) => String(day.index) === filter);
  days.forEach((day) => {
    state.lessons.filter((item) => item.classId === classItem.id && item.day === day.index)
      .sort((a, b) => a.slot - b.slot)
      .forEach((lesson) => rows.push([
        day.name,
        lesson.startTime && lesson.endTime
          ? `${lesson.startTime}–${lesson.endTime}`
          : `${SLOTS[lesson.slot]?.start || ""}–${SLOTS[lesson.slot]?.end || ""}`,
        lesson.subject,
        subjectForLesson(lesson)?.fullName || "",
        lesson.code || subjectForLesson(lesson)?.code || "",
        lesson.teacherCodes || "",
        String(lesson.teacherCodes || "").split("/").filter(Boolean)
          .map((code) => teacherForCode(code, classItem.department)?.name || "Name not supplied").join(", "),
        lesson.room || "",
        lesson.type
      ]));
  });
  const blob = new Blob([`\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${classItem.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase()}-timetable.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  showToast("Your timetable has been exported.");
}

document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
}).format(new Date()).toUpperCase();
document.getElementById("footerYear").textContent = new Date().getFullYear();
saveState();
renderAll();

document.getElementById("departmentSelect").addEventListener("change", () => {
  renderAll();
});
document.getElementById("classSelect").addEventListener("change", renderAll);
document.getElementById("daySelect").addEventListener("change", renderTimetable);
document.getElementById("previousWeek").addEventListener("click", () => {
  currentWeek.setDate(currentWeek.getDate() - 7);
  renderTimetable();
});
document.getElementById("nextWeek").addEventListener("click", () => {
  currentWeek.setDate(currentWeek.getDate() + 7);
  renderTimetable();
});
document.getElementById("todayButton").addEventListener("click", () => {
  currentWeek = getWeekStart(new Date());
  const day = new Date().getDay();
  document.getElementById("daySelect").value = day >= 1 && day <= 5 ? String(day) : "all";
  renderTimetable();
});
document.getElementById("timetableGrid").addEventListener("click", (event) => {
  const teacherCode = event.target.closest("[data-teacher-code]");
  if (teacherCode) {
    event.stopPropagation();
    const teacher = teacherForCode(teacherCode.dataset.teacherCode, selectedDepartmentId());
    if (teacher) openTeacherProfile(teacher);
    else showToast(`${teacherCode.dataset.teacherCode}: no teacher details are available.`);
    return;
  }
  const card = event.target.closest("[data-lesson-id]");
  const empty = event.target.closest(".empty-slot");
  if (card) {
    const lesson = state.lessons.find((item) => item.id === card.dataset.lessonId);
    if (lesson) openLessonEditor(lesson);
  } else if (empty) {
    openLessonEditor(null, Number(empty.dataset.day), Number(empty.dataset.slot));
  }
});
document.getElementById("sessionDashboard").addEventListener("click", (event) => {
  const card = event.target.closest("[data-lesson-id]");
  const lesson = state.lessons.find((item) => item.id === card?.dataset.lessonId);
  if (lesson) openLessonEditor(lesson);
});
document.getElementById("addLessonButton").addEventListener("click", () => openLessonEditor());
lessonForm.elements.subject.addEventListener("change", assignTeacherForLessonSubject);
lessonForm.elements.slot.addEventListener("change", () => {
  const slot = SLOTS[Number(lessonForm.elements.slot.value)];
  if (!slot) return;
  lessonForm.elements.startTime.value = slot.start;
  lessonForm.elements.endTime.value = slot.end;
});
lessonForm.elements.startTime.addEventListener("change", () => {
  const slotIndex = SLOTS.findIndex((item) => item.start === lessonForm.elements.startTime.value);
  if (slotIndex >= 0) lessonForm.elements.slot.value = String(slotIndex);
});
document.getElementById("deleteLessonButton").addEventListener("click", () => {
  if (!editingId) return;
  const removedLesson = state.lessons.find((item) => item.id === editingId);
  state.lessons = state.lessons.filter((item) => item.id !== editingId);
  recordRecentUpdate(`Removed timetable session ${removedLesson?.subject || ""}`.trim());
  saveState();
  closeModal(lessonModal);
  renderAll();
  showToast("Class removed from the timetable.");
});
lessonForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!lessonForm.reportValidity()) return;
  const classItem = selectedClass();
  if (!classItem) {
    showToast("Create a class before adding lessons.");
    return;
  }
  const day = Number(lessonForm.elements.day.value);
  const slot = Number(lessonForm.elements.slot.value);
  const startTime = lessonForm.elements.startTime.value;
  const endTime = lessonForm.elements.endTime.value;
  if (startTime && endTime && endTime <= startTime) {
    showToast("End time must be later than start time.");
    lessonForm.elements.endTime.focus();
    return;
  }
  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };
  const start = toMinutes(startTime || SLOTS[slot].start);
  const end = toMinutes(endTime || SLOTS[slot].end);
  const codes = lessonForm.elements.teacherCodes.value.trim().toUpperCase();
  const invalidCode = codes.split("/").filter(Boolean).find((code) =>
    !teacherForCode(code, classItem.department)
  );
  if (invalidCode) {
    showToast(`Add teacher ${invalidCode} to ${departmentFor(classItem.department)?.short} before assigning the code.`);
    lessonForm.elements.teacherCodes.focus();
    return;
  }
  const conflict = state.lessons.find((item) => {
    if (item.id === editingId || item.day !== day || item.department !== classItem.department) return false;
    const itemStart = toMinutes(item.startTime || SLOTS[item.slot]?.start || "00:00");
    const itemEnd = toMinutes(item.endTime || SLOTS[item.slot]?.end || "00:00");
    const overlaps = start < itemEnd && itemStart < end;
    const sharedTeacher = codes.split("/").some((code) =>
      code && String(item.teacherCodes || "").split("/").includes(code)
    );
    return overlaps && (item.classId === classItem.id || sharedTeacher);
  });
  if (conflict) {
    showToast(conflict.classId === classItem.id
      ? "This class already has a session at that time."
      : "This teacher is already scheduled at that time.");
    return;
  }
  const lesson = {
    id: editingId || makeId("lesson"),
    classId: classItem.id,
    department: classItem.department,
    day,
    slot: SLOTS.findIndex((item) => item.start === startTime) >= 0
      ? SLOTS.findIndex((item) => item.start === startTime)
      : slot,
    subject: lessonForm.elements.subject.value.trim(),
    code: lessonForm.elements.code.value.trim(),
    teacherCodes: codes,
    groupName: lessonForm.elements.groupName.value.trim(),
    category: lessonForm.elements.type.value === "special"
      ? lessonForm.elements.groupName.value.trim()
      : "",
    room: lessonForm.elements.room.value.trim(),
    startTime: startTime || SLOTS[slot].start,
    endTime: endTime || SLOTS[slot].end,
    type: lessonForm.elements.type.value
  };
  let subjectRecord = state.subjects.find((item) =>
    item.department === classItem.department &&
    (item.abbreviation.toLowerCase() === lesson.subject.toLowerCase() ||
      (item.fullName && item.fullName.toLowerCase() === lesson.subject.toLowerCase()))
  );
  if (!subjectRecord) {
    subjectRecord = {
      id: makeId("subject"),
      department: classItem.department,
      abbreviation: lesson.subject,
      fullName: "",
      code: lesson.code,
      teacherCodes: codes
    };
    state.subjects.push(subjectRecord);
  } else {
    lesson.subject = subjectRecord.abbreviation;
    lesson.code = subjectRecord.code || lesson.code;
    if (["lecture", "lab"].includes(lesson.type)) subjectRecord.teacherCodes = codes;
  }
  state.lessons = editingId
    ? state.lessons.map((item) => item.id === editingId ? lesson : item)
    : [...state.lessons, lesson];
  recordRecentUpdate(`${editingId ? "Updated" : "Added"} ${lesson.subject} on ${DAYS[day - 1].name}`);
  saveState();
  closeModal(lessonModal);
  renderAll();
  showToast(editingId ? "Class updated successfully." : "Class added to the timetable.");
});

document.getElementById("customizeButton").addEventListener("click", () => openSettings());
document.getElementById("settingsLink").addEventListener("click", (event) => {
  event.preventDefault();
  openSettings("classes");
  document.getElementById("sidebar").classList.remove("open");
});
settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!settingsForm.reportValidity()) return;
  state.institution = settingsForm.elements.institution.value.trim();
  const department = departmentFor(document.getElementById("profileDepartment").value);
  if (department) {
    department.academicYear = settingsForm.elements.academicYear.value.trim();
    department.semester = settingsForm.elements.semester.value.trim();
    department.routine = settingsForm.elements.routine.value.trim();
  }
  recordRecentUpdate("College and department settings updated");
  saveState();
  closeModal(settingsModal);
  renderAll();
  showToast("College settings saved.");
});
document.getElementById("profileDepartment").addEventListener("change", () => {
  loadDepartmentProfile();
  document.getElementById("teacherDepartment").value = document.getElementById("profileDepartment").value;
  renderSettingsLists();
});
document.getElementById("addDepartmentButton").addEventListener("click", () => {
  const input = settingsForm.elements.newDepartment;
  const name = input.value.trim();
  const shortInput = settingsForm.elements.newDepartmentShort;
  const short = shortInput.value.trim().toUpperCase();
  if (!name || !short) {
    input.focus();
    showToast("Enter a department name and short code first.");
    return;
  }
  if (!/^[A-Z0-9-]{1,12}$/.test(short)) {
    shortInput.focus();
    showToast("Use 1–12 letters, numbers, or hyphens for the department code.");
    return;
  }
  if (state.departments.some((item) =>
    item.name.trim().toLowerCase() === name.toLowerCase() ||
    item.short.trim().toLowerCase() === short.toLowerCase()
  )) {
    showToast("A department with that name or short code already exists.");
    return;
  }
  const baseId = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "department";
  let id = baseId;
  let suffix = 2;
  while (state.departments.some((item) => item.id === id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }
  state.departments.push({
    id,
    name,
    short,
    course: "",
    academicYear: "",
    semester: "",
    routine: ""
  });
  recordRecentUpdate(`Added department ${name} (${short})`);
  document.getElementById("profileDepartment").value = id;
  document.getElementById("teacherDepartment").value = id;
  fillDepartmentFilters(id);
  renderSettingsLists();
  loadDepartmentProfile();
  renderAll();
  saveState();
  input.value = "";
  shortInput.value = "";
  showToast(`${name} department added. You can now add its teachers and subjects.`);
});
document.getElementById("addClassButton").addEventListener("click", () => {
  const nameInput = settingsForm.elements.newClass;
  const name = nameInput.value.trim();
  const department = settingsForm.elements.classDepartment.value;
  if (!name || !department) {
    nameInput.focus();
    showToast("Choose a department and enter a class name.");
    return;
  }
  if (state.classes.some((item) => item.department === department && item.name.toLowerCase() === name.toLowerCase())) {
    showToast("That class is already listed.");
    return;
  }
  const item = { id: makeId("class"), department, name };
  state.classes.push(item);
  recordRecentUpdate(`Added class section ${name}`);
  renderSettingsLists();
  fillDepartmentFilters(department);
  document.getElementById("classSelect").value = item.id;
  saveState();
  renderTimetable();
  nameInput.value = "";
  showToast(`${name} added to classes.`);
});
document.getElementById("addTeacherButton").addEventListener("click", () => {
  const input = settingsForm.elements.newTeacher;
  const name = input.value.trim();
  const department = settingsForm.elements.teacherDepartment.value;
  const shortName = settingsForm.elements.teacherShortName.value.trim();
  const designation = settingsForm.elements.teacherDesignation.value.trim();
  const code = shortName.toUpperCase();
  if (!code || !department) {
    input.focus();
    showToast("Enter a teacher code and department.");
    return;
  }
  const duplicate = state.teachers.find((item) =>
    item.id !== editingTeacherId &&
    item.department === department &&
    ((name && item.name.trim().toLowerCase() === name.toLowerCase()) ||
      item.code.trim().toLowerCase() === code.toLowerCase())
  );
  if (duplicate) {
    showToast("A teacher with that name or code is already listed.");
    input.focus();
    return;
  }
  const existing = state.teachers.find((item) => item.id === editingTeacherId);
  if (!existing && !name) {
    input.focus();
    showToast("A new teacher needs a name. Edit BC or HR to add the details when verified.");
    return;
  }
  if (existing) {
    const previousCode = existing.code;
    const previousDepartment = existing.department;
    existing.name = name;
    existing.department = department;
    existing.code = code;
    existing.designation = designation;
    existing.verified = Boolean(name && designation);
    if (previousDepartment !== department) {
      state.lessons.filter((lesson) => lesson.department === previousDepartment)
        .forEach((lesson) => {
          lesson.teacherCodes = String(lesson.teacherCodes || "").split("/")
            .filter((item) => item !== previousCode).join("/");
        });
      state.subjects.filter((subject) => subject.department === previousDepartment)
        .forEach((subject) => {
          subject.teacherCodes = String(subject.teacherCodes || "").split("/")
            .filter((item) => item !== previousCode).join("/");
        });
    } else if (previousCode !== code) {
      state.lessons.filter((lesson) => lesson.department === previousDepartment)
        .forEach((lesson) => {
          lesson.teacherCodes = String(lesson.teacherCodes || "").split("/")
            .map((item) => item === previousCode ? code : item).join("/");
        });
      state.subjects.filter((subject) => subject.department === previousDepartment)
        .forEach((subject) => {
          subject.teacherCodes = String(subject.teacherCodes || "").split("/")
            .map((item) => item === previousCode ? code : item).join("/");
        });
    }
  } else {
    const teacher = {
      id: makeId("teacher"),
      department,
      name,
      code,
      designation,
      verified: Boolean(name && designation)
    };
    state.teachers.push(teacher);
  }
  recordRecentUpdate(`${existing ? "Updated" : "Added"} teacher ${name || code} (${code})`);
  editingTeacherId = null;
  document.getElementById("addTeacherButton").textContent = "+ Add teacher";
  renderSettingsLists();
  saveState();
  renderDepartmentCards();
  renderTimetable();
  renderSpecialSessions();
  renderTeacherDirectory();
  fillTeacherScheduleOptions();
  renderTeacherTimetable();
  input.value = "";
  settingsForm.elements.teacherShortName.value = "";
  settingsForm.elements.teacherDesignation.value = "";
  showToast(existing ? `${name} updated.` : `${name} added to faculty.`);
});

document.getElementById("addSubjectButton").addEventListener("click", () => {
  const department = document.getElementById("profileDepartment").value;
  const abbreviation = settingsForm.elements.newSubject.value.trim();
  const code = settingsForm.elements.subjectCode.value.trim().toUpperCase();
  const fullName = settingsForm.elements.subjectFullName.value.trim();
  const teacherCodes = settingsForm.elements.subjectTeachers.value.trim().toUpperCase();
  if (!abbreviation) {
    settingsForm.elements.newSubject.focus();
    showToast("Enter a subject abbreviation.");
    return;
  }
  const invalidCode = teacherCodes.split("/").filter(Boolean).find((teacherCode) =>
    !teacherForCode(teacherCode, department)
  );
  if (invalidCode) {
    showToast(`Teacher code ${invalidCode} is not listed in this department.`);
    settingsForm.elements.subjectTeachers.focus();
    return;
  }
  const duplicate = (state.subjects || []).find((item) =>
    item.department === department &&
    item.id !== editingSubjectId &&
    item.abbreviation.toLowerCase() === abbreviation.toLowerCase()
  );
  if (duplicate) {
    showToast("That subject name is already listed in this department.");
    return;
  }
  const existing = state.subjects.find((item) => item.id === editingSubjectId);
  if (existing) {
    const previousAbbreviation = existing.abbreviation;
    const oldPrefix = `${previousAbbreviation.toLowerCase()} `;
    const lessonsForSubject = state.lessons.filter((lesson) => {
      if (lesson.department !== department || !["lecture", "lab"].includes(lesson.type)) return false;
      const lessonSubject = lesson.subject.toLowerCase();
      return lessonSubject === previousAbbreviation.toLowerCase() || lessonSubject.startsWith(oldPrefix);
    });
    existing.abbreviation = abbreviation;
    existing.code = code;
    existing.fullName = fullName;
    existing.teacherCodes = teacherCodes;
    lessonsForSubject.forEach((lesson) => {
      const suffix = lesson.subject.slice(previousAbbreviation.length);
      lesson.subject = `${abbreviation}${suffix}`;
      lesson.teacherCodes = teacherCodes;
      lesson.code = code;
    });
  } else {
    state.subjects = state.subjects || [];
    state.subjects.push({
      id: makeId("subject"),
      department,
      abbreviation,
      fullName,
      code,
      teacherCodes
    });
  }
  recordRecentUpdate(`${existing ? "Updated" : "Added"} subject ${abbreviation}`);
  renderSettingsLists();
  renderDepartmentCards();
  renderDashboard();
  renderTeacherDirectory();
  saveState();
  editingSubjectId = null;
  document.getElementById("addSubjectButton").textContent = "+ Add / update subject";
  settingsForm.elements.newSubject.value = "";
  settingsForm.elements.subjectCode.value = "";
  settingsForm.elements.subjectFullName.value = "";
  settingsForm.elements.subjectTeachers.value = "";
  showToast(existing ? `${abbreviation} updated.` : `${abbreviation} added to subjects.`);
});

document.getElementById("departmentList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-department]");
  if (!button) return;
  const department = state.departments.find((item) => item.id === button.dataset.removeDepartment);
  if (!department) return;
  if (state.departments.length <= 1) {
    showToast("Keep at least one department.");
    return;
  }
  if (state.classes.some((item) => item.department === department.id)) {
    showToast("Remove this department's classes before removing it.");
    return;
  }
  state.departments = state.departments.filter((item) => item.id !== department.id);
  state.teachers = state.teachers.filter((item) => item.department !== department.id);
  state.subjects = state.subjects.filter((item) => item.department !== department.id);
  state.lessons = state.lessons.filter((item) => item.department !== department.id);
  recordRecentUpdate(`Removed department ${department.name}`);
  renderSettingsLists();
  fillDepartmentFilters();
  saveState();
  renderAll();
  showToast(`${department.name} removed.`);
});
document.getElementById("classList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-class]");
  if (!button) return;
  const classItem = state.classes.find((item) => item.id === button.dataset.removeClass);
  if (!classItem) return;
  if (state.classes.length <= 1) {
    showToast("Keep at least one class in the timetable.");
    return;
  }
  state.classes = state.classes.filter((item) => item.id !== classItem.id);
  state.lessons = state.lessons.filter((item) => item.classId !== classItem.id);
  renderSettingsLists();
  fillDepartmentFilters();
  saveState();
  renderTimetable();
  showToast(`${classItem.name} removed.`);
});
document.getElementById("subjectList").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-subject]");
  if (editButton) {
    const subject = state.subjects.find((item) => item.id === editButton.dataset.editSubject);
    if (!subject) return;
    editingSubjectId = subject.id;
    settingsForm.elements.newSubject.value = subject.abbreviation;
    settingsForm.elements.subjectCode.value = subject.code || "";
    settingsForm.elements.subjectFullName.value = subject.fullName || "";
    settingsForm.elements.subjectTeachers.value = subject.teacherCodes || "";
    document.getElementById("addSubjectButton").textContent = "Save subject";
    settingsForm.elements.newSubject.focus();
    return;
  }
  const button = event.target.closest("[data-remove-subject]");
  if (!button) return;
  const subject = (state.subjects || []).find((item) => item.id === button.dataset.removeSubject);
  if (!subject) return;
  state.subjects = (state.subjects || []).filter((item) => item.id !== subject.id);
  recordRecentUpdate(`Removed subject ${subject.abbreviation}`);
  renderSettingsLists();
  renderDepartmentCards();
  renderDashboard();
  renderTeacherDirectory();
  saveState();
  showToast(`${subject.abbreviation} removed from subjects.`);
});
document.getElementById("teacherList").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-teacher]");
  if (editButton) {
    const teacher = state.teachers.find((item) => item.id === editButton.dataset.editTeacher);
    if (!teacher) return;
    editingTeacherId = teacher.id;
    document.getElementById("profileDepartment").value = teacher.department;
    loadDepartmentProfile();
    renderSettingsLists();
    settingsForm.elements.teacherDepartment.value = teacher.department;
    settingsForm.elements.newTeacher.value = teacher.name;
    settingsForm.elements.teacherShortName.value = teacher.code || "";
    settingsForm.elements.teacherDesignation.value = teacher.designation || "";
    document.getElementById("addTeacherButton").textContent = "Save teacher";
    settingsForm.elements.newTeacher.focus();
    return;
  }
  const button = event.target.closest("[data-remove-teacher]");
  if (!button) return;
  const teacher = state.teachers.find((item) => item.id === button.dataset.removeTeacher);
  if (!teacher) return;
  state.teachers = state.teachers.filter((item) => item.id !== teacher.id);
  recordRecentUpdate(`Removed teacher ${teacher.name || teacher.code} (${teacher.code})`);
  const removeCode = (codes) => String(codes || "").split("/")
    .filter((code) => code !== teacher.code).join("/");
  state.lessons.filter((lesson) => lesson.department === teacher.department)
    .forEach((lesson) => { lesson.teacherCodes = removeCode(lesson.teacherCodes); });
  state.subjects.filter((subject) => subject.department === teacher.department)
    .forEach((subject) => { subject.teacherCodes = removeCode(subject.teacherCodes); });
  renderSettingsLists();
  saveState();
  renderDepartmentCards();
  renderTimetable();
  renderTeacherDirectory();
  fillTeacherScheduleOptions();
  renderTeacherTimetable();
  showToast(`${teacher.name || teacher.code} removed from faculty.`);
});

document.getElementById("exportButton").addEventListener("click", exportTimetable);
document.getElementById("exportTeachersButton").addEventListener("click", exportTeacherRecords);
document.getElementById("reportTeachersButton").addEventListener("click", exportTeacherRecords);
document.getElementById("reportTimetableButton").addEventListener("click", exportTimetable);
document.getElementById("printButton").addEventListener("click", () => window.print());
document.getElementById("teacherSearch").addEventListener("input", renderTeacherDirectory);
document.getElementById("teacherDepartmentFilter").addEventListener("change", renderTeacherDirectory);
document.getElementById("teacherDesignationFilter").addEventListener("change", renderTeacherDirectory);
document.getElementById("teacherSubjectFilter").addEventListener("change", renderTeacherDirectory);
document.getElementById("teacherScheduleSelect").addEventListener("change", renderTeacherTimetable);
document.getElementById("teacherDirectoryRows").addEventListener("click", (event) => {
  const profileButton = event.target.closest("[data-profile-teacher]");
  if (profileButton) {
    const teacher = state.teachers.find((item) => item.id === profileButton.dataset.profileTeacher);
    if (teacher) openTeacherProfile(teacher);
    return;
  }
  const editButton = event.target.closest("[data-edit-directory-teacher]");
  if (!editButton) return;
  const teacher = state.teachers.find((item) => item.id === editButton.dataset.editDirectoryTeacher);
  if (!teacher) return;
  openSettings("faculty");
  document.getElementById("profileDepartment").value = teacher.department;
  loadDepartmentProfile();
  renderSettingsLists();
  document.querySelectorAll("#teacherList [data-edit-teacher]").forEach((button) => {
    if (button.dataset.editTeacher === teacher.id) button.click();
  });
});
document.getElementById("globalSearchInput").addEventListener("input", renderGlobalSearch);
document.getElementById("globalSearchResults").addEventListener("click", (event) => {
  const result = event.target.closest("[data-search-type]");
  if (!result) return;
  const type = result.dataset.searchType;
  const id = result.dataset.searchId;
  const department = result.dataset.department;
  if (type === "teacher") {
    const teacher = state.teachers.find((item) => item.id === id);
    if (teacher) openTeacherProfile(teacher);
  } else if (type === "department") {
    document.getElementById("departmentSelect").value = id;
    fillClassFilter();
    renderAll();
    document.getElementById("overview").scrollIntoView({ behavior: "smooth" });
  } else if (type === "class" || type === "lesson") {
    document.getElementById("departmentSelect").value = department;
    fillClassFilter(type === "class" ? id : result.dataset.classId);
    if (type === "lesson") document.getElementById("daySelect").value = result.dataset.day;
    renderAll();
    document.getElementById("timetable").scrollIntoView({ behavior: "smooth" });
  } else if (type === "subject") {
    document.getElementById("departmentSelect").value = department;
    fillClassFilter();
    renderAll();
    const subject = state.subjects.find((item) => item.id === id);
    document.getElementById("timetableSearch").value = subject?.abbreviation || "";
    document.getElementById("timetableSearch").dispatchEvent(new Event("input"));
    document.getElementById("timetable").scrollIntoView({ behavior: "smooth" });
  }
  document.getElementById("globalSearchResults").hidden = true;
  document.getElementById("globalSearchInput").value = "";
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".global-search-wrap")) {
    document.getElementById("globalSearchResults").hidden = true;
  }
});
document.getElementById("timetableSearch").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  let matches = 0;
  document.querySelectorAll(".class-card").forEach((card) => {
    const lesson = state.lessons.find((item) => item.id === card.dataset.lessonId);
    const teacherNames = state.teachers.filter((item) =>
      item.department === lesson?.department &&
      String(lesson?.teacherCodes || "").split("/").includes(item.code)
    ).map((item) => item.name).join(" ");
    const searchable = `${lesson?.subject || ""} ${subjectForLesson(lesson)?.fullName || ""} ${teacherNames} ${lesson?.teacherCodes || ""}`.toLowerCase();
    const visible = !query || searchable.includes(query);
    card.style.display = visible ? "" : "none";
    if (visible && query) matches += 1;
  });
  if (query) showToast(`${matches} timetable ${matches === 1 ? "session" : "sessions"} found.`);
});

const savedTheme = localStorage.getItem("nhit-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
document.getElementById("themeToggle").addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("nhit-theme", isDark ? "light" : "dark");
});

function addAssistantMessage(sender, text) {
  const chat = document.getElementById("assistantChat");
  const message = document.createElement("div");
  message.className = sender === "You" ? "assistant-message user-message" : "assistant-message";
  const name = document.createElement("strong");
  name.textContent = sender;
  const body = document.createElement("p");
  body.textContent = text;
  message.append(name, body);
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
}

function timetableForDay(dayIndex, classItem = selectedClass()) {
  if (!classItem) return [];
  return state.lessons
    .filter((lesson) => lesson.classId === classItem.id && lesson.day === dayIndex)
    .sort((a, b) => (a.slot - b.slot));
}

function answerCollegeQuestion(question) {
  const q = question.toLowerCase();
  const tokens = new Set(q.split(/[^a-z0-9]+/).filter(Boolean));
  const hasToken = (text) => tokens.has(text.toLowerCase());
  const mentionsCst = /\bcst\b|computer science/.test(q);
  const department = mentionsCst ? "cst" : selectedDepartmentId();
  const classItem = state.classes.find((item) =>
    item.department === department && (selectedClass()?.department !== department || item.id === selectedClass()?.id)
  ) || state.classes.find((item) => item.department === department);
  const lessons = state.lessons.filter((item) => item.department === department && item.classId === classItem?.id);
  const getTeacher = (code) => teacherForCode(code, department);
  const teacherLabel = (code) => {
    const teacher = getTeacher(code);
    if (!teacher) return `${code} (no teacher record)`;
    return teacher.name
      ? `${teacher.name} (${code})`
      : `${code} (name and designation not supplied)`;
  };
  const formatLesson = (lesson) => {
    const codes = String(lesson.teacherCodes || "").split("/").filter(Boolean);
    const teachers = codes.map(teacherLabel);
    return `${lesson.startTime}–${lesson.endTime} ${lesson.subject}${teachers.length ? ` — ${teachers.join(", ")}` : ""}${lesson.category ? ` · ${lesson.category}` : ""}`;
  };
  const fullDay = (dayIndex) => {
    const day = DAYS.find((item) => item.index === dayIndex);
    const entries = timetableForDay(dayIndex, classItem);
    return entries.length
      ? `${day.name}: ${entries.map(formatLesson).join("; ")}`
      : `No timetable entries are listed for ${day.name}.`;
  };
  const groupNumber = q.match(/group\s*([12])/i)?.[1];
  if (q.includes("major project") && groupNumber) {
    const project = lessons.find((item) =>
      item.type === "project" && item.subject.toLowerCase().includes(`group ${groupNumber}`)
    );
    return project
      ? `${project.groupName || project.subject}: ${formatLesson(project)}.`
      : `Major Project Group ${groupNumber} is not listed for ${departmentFor(department)?.short || "this department"}.`;
  }
  if ((q.includes("mpmc") && q.includes("lab")) ||
      (q.includes("job") && (q.includes("special") || q.includes("class")))) {
    const session = lessons.find((item) =>
      (q.includes("mpmc") && item.type === "lab" && item.subject.toLowerCase().includes("mpmc")) ||
      (q.includes("job") && item.type === "special")
    );
    return session
      ? `${session.subject}: ${formatLesson(session)}.`
      : "That lab or special class is not listed in the selected department.";
  }
  if ((q.includes("all") || q.includes("list") || q.includes("show")) && q.includes("teacher")) {
    const teachers = state.teachers.filter((item) => item.department === department);
    return teachers.length
      ? teachers.map((teacher) =>
        `${teacher.code}: ${teacher.name || "Name not supplied"} — ${teacher.designation || "Designation not supplied"}`
      ).join("; ")
      : `No ${departmentFor(department)?.short || ""} teachers are listed.`;
  }
  const day = DAYS.find((item) => hasToken(item.name.toLowerCase()));
  const asksWeekly = q.includes("complete") || q.includes("whole week") || q.includes("weekly") ||
    (mentionsCst && q.includes("timetable")) || q.includes("full week");
  if (asksWeekly) return DAYS.map((item) => fullDay(item.index)).join("\n");
  if (day) return fullDay(day.index);
  if (q.includes("daily") || q.includes("today") || q.includes("timetable") || q.includes("schedule")) {
    let dayIndex = new Date().getDay();
    if (q.includes("tomorrow")) dayIndex = dayIndex === 6 ? 0 : dayIndex + 1;
    return dayIndex >= 1 && dayIndex <= 5
      ? fullDay(dayIndex)
      : "No classes are scheduled on weekends.";
  }
  const subjects = state.subjects.filter((item) => item.department === department);
  const matchedSubject = subjects.find((subject) => {
    const fullName = subject.fullName.toLowerCase();
    const subjectWords = fullName.split(/[^a-z0-9]+/).filter(Boolean);
    const abbreviationMatches = subject.abbreviation.includes(" ") || subject.abbreviation.includes("-")
      ? q.includes(subject.abbreviation.toLowerCase())
      : hasToken(subject.abbreviation);
    const nameMatches = fullName && (q.includes(fullName) ||
      subjectWords.every((word) => tokens.has(word)) ||
      (fullName.includes("advanced computer networking") &&
        tokens.has("advanced") && tokens.has("networking")));
    return abbreviationMatches || nameMatches;
  });
  if (matchedSubject) {
    const assignedCodes = matchedSubject.teacherCodes ||
      [...new Set(lessons.filter((lesson) =>
        lesson.subject.toLowerCase() === matchedSubject.abbreviation.toLowerCase()
      ).flatMap((lesson) => String(lesson.teacherCodes || "").split("/").filter(Boolean)))].join("/");
    const assigned = assignedCodes.split("/").filter(Boolean).map(teacherLabel);
    return assigned.length
      ? `${matchedSubject.fullName || matchedSubject.abbreviation}: ${assigned.join("; ")}.`
      : `No teacher assignment is recorded for ${matchedSubject.fullName || matchedSubject.abbreviation}.`;
  }
  const matchedTeacher = state.teachers.find((item) =>
    item.department === department &&
    (hasToken(item.code) || (item.name && q.includes(item.name.toLowerCase())))
  );
  if (matchedTeacher) {
    const assignedSubjects = state.subjects.filter((item) =>
      item.department === department && String(item.teacherCodes || "").split("/").includes(matchedTeacher.code)
    ).map((item) => item.fullName || item.abbreviation);
    return `${teacherLabel(matchedTeacher.code)} — ${matchedTeacher.designation || "Designation not supplied"}. Subjects: ${assignedSubjects.join(", ") || "none listed"}.`;
  }
  return `I couldn't find that in the ${departmentFor(department)?.short || "selected department"} records. Ask about a teacher, subject, project group, lab, special class, or a weekday timetable.`;
}

document.getElementById("assistantForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("assistantInput");
  const question = input.value.trim();
  if (!question) return;
  addAssistantMessage("You", question);
  addAssistantMessage("NHIT Assistant", answerCollegeQuestion(question));
  input.value = "";
});
document.getElementById("notificationButton").addEventListener("click", () => showToast("You're all caught up."));
document.getElementById("helpLink").addEventListener("click", (event) => {
  event.preventDefault();
  openModal(document.getElementById("helpModal"));
});
document.getElementById("accountButton").addEventListener("click", () => openSettings());
document.getElementById("topAccount").addEventListener("click", () => openSettings());
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeModal(document.getElementById(button.dataset.close)));
});
document.querySelectorAll(".modal-layer").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(lessonModal);
    closeModal(settingsModal);
    closeModal(teacherProfileModal);
    closeModal(document.getElementById("helpModal"));
    document.getElementById("sidebar").classList.remove("open");
  }
});
document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.querySelectorAll(".nav-link[data-section]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    const section = link.dataset.section;
    document.getElementById("breadcrumbTitle").textContent = section;
    if (section === "CST Department" || section === "Mechanical Department") {
      const departmentId = section === "CST Department" ? "cst" : "mechanical";
      document.getElementById("departmentSelect").value = departmentId;
      fillClassFilter();
      renderAll();
      document.getElementById("overview").scrollIntoView({ behavior: "smooth" });
    } else if (section === "Teacher Management") {
      openSettings("faculty");
    } else if (section === "Settings") {
      openSettings();
    } else {
      const targets = {
        Dashboard: "overview",
        "All Teachers": "allTeachers",
        Subjects: "subjects",
        "Class Timetable": "timetable",
        "Teacher Timetable": "teacherTimetable",
        Reports: "reports"
      };
      document.getElementById(targets[section] || "overview")
        .scrollIntoView({ behavior: "smooth" });
    }
    document.getElementById("sidebar").classList.remove("open");
  });
});
initializeApi();
