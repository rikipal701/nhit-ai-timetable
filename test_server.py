import tempfile
import unittest
from pathlib import Path

from server import create_app


class CollegeApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        database_path = Path(self.temp_dir.name, "test.sqlite3").as_posix()
        self.app = create_app(f"sqlite:///{database_path}")
        self.app.testing = True
        self.client = self.app.test_client()
        self.state = {
            "version": 5,
            "institution": "NHIT",
            "location": "Durgapur",
            "departments": [
                {"id": "cst", "name": "Computer Science and Technology", "short": "CST"},
                {"id": "mechanical", "name": "Mechanical Engineering", "short": "ME"},
            ],
            "classes": [
                {"id": "class-cst", "department": "cst", "name": "CST 3rd Year"},
                {"id": "class-me", "department": "mechanical", "name": "ME A1"},
            ],
            "teachers": [
                {
                    "id": "teacher-ar",
                    "department": "cst",
                    "code": "AR",
                    "name": "Ankita Roy",
                    "designation": "Lecturer",
                    "verified": True,
                },
                {
                    "id": "teacher-bc",
                    "department": "cst",
                    "code": "BC",
                    "name": "",
                    "designation": "",
                    "verified": False,
                },
            ],
            "subjects": [
                {
                    "id": "subject-graphics",
                    "department": "cst",
                    "abbreviation": "COMPUTER GRAPHICS",
                    "fullName": "Computer Graphics",
                    "teacherCodes": "AR",
                },
                {
                    "id": "subject-ss-eng",
                    "department": "cst",
                    "abbreviation": "SS-ENG",
                    "fullName": "",
                    "teacherCodes": "BC",
                },
            ],
            "lessons": [
                {
                    "id": "lesson-graphics",
                    "classId": "class-cst",
                    "department": "cst",
                    "day": 1,
                    "slot": 0,
                    "startTime": "10:00",
                    "endTime": "11:00",
                    "subject": "COMPUTER GRAPHICS",
                    "teacherCodes": "AR",
                    "type": "lecture",
                }
            ],
            "recentUpdates": [],
        }
        response = self.client.put("/api/state", json=self.state)
        self.assertEqual(response.status_code, 200, response.get_json())

    def tearDown(self):
        self.app.extensions["nhit_engine"].dispose()
        self.temp_dir.cleanup()

    def test_bootstrap_filter_profile_search_and_reports(self):
        bootstrap = self.client.get("/api/bootstrap").get_json()
        self.assertTrue(bootstrap["initialized"])
        self.assertEqual(bootstrap["state"]["teachers"][0]["subject"], "Computer Graphics")

        teachers = self.client.get("/api/teachers?department=cst&q=ankita").get_json()
        self.assertEqual([teacher["code"] for teacher in teachers], ["AR"])

        profile = self.client.get("/api/teachers/teacher-ar").get_json()
        self.assertEqual(profile["departmentName"], "Computer Science and Technology")
        self.assertEqual(profile["subjects"], ["Computer Graphics"])
        self.assertEqual(len(profile["schedule"]), 1)

        search = self.client.get("/api/search?q=graphics").get_json()
        self.assertTrue(any(item["type"] == "subject" for item in search))
        report = self.client.get("/api/reports/summary").get_json()
        self.assertEqual(report["totalTeachers"], 1)
        self.assertEqual(report["totalDepartments"], 2)

    def test_state_rejects_overlaps_without_replacing_saved_data(self):
        invalid_state = dict(self.state)
        invalid_state["lessons"] = self.state["lessons"] + [{
            "id": "lesson-overlap",
            "classId": "class-cst",
            "department": "cst",
            "day": 1,
            "slot": 0,
            "startTime": "10:30",
            "endTime": "11:30",
            "subject": "COMPUTER GRAPHICS",
            "teacherCodes": "AR",
            "type": "lecture",
        }]
        response = self.client.put("/api/state", json=invalid_state)
        self.assertEqual(response.status_code, 400)
        self.assertIn("overlaps", response.get_json()["error"])
        self.assertEqual(len(self.client.get("/api/timetable?department=cst").get_json()), 1)

    def test_state_persists_added_department_with_teacher_and_subject(self):
        state = {
            **self.state,
            "departments": self.state["departments"] + [
                {"id": "mining", "name": "Mining Engineering", "short": "MIN"},
            ],
            "teachers": self.state["teachers"] + [{
                "id": "teacher-min",
                "department": "mining",
                "code": "MN",
                "name": "Mina Nath",
                "designation": "Lecturer",
                "verified": True,
            }],
            "subjects": self.state["subjects"] + [{
                "id": "subject-min",
                "department": "mining",
                "abbreviation": "MINING BASICS",
                "fullName": "Mining Basics",
                "teacherCodes": "MN",
            }],
        }

        response = self.client.put("/api/state", json=state)

        self.assertEqual(response.status_code, 200, response.get_json())
        saved = self.client.get("/api/bootstrap").get_json()["state"]
        self.assertIn("mining", [item["id"] for item in saved["departments"]])
        subject = next(item for item in saved["subjects"] if item["id"] == "subject-min")
        teacher = next(item for item in saved["teachers"] if item["id"] == "teacher-min")
        self.assertEqual(subject["teacherCodes"], "MN")
        self.assertEqual(teacher["subject"], "Mining Basics")

    def test_teacher_crud_rejects_duplicate_names(self):
        duplicate = self.client.post("/api/teachers", json={
            "department": "cst",
            "code": "NEW",
            "name": "ankita roy",
            "designation": "Lecturer",
        })
        self.assertEqual(duplicate.status_code, 409)

        created = self.client.post("/api/teachers", json={
            "department": "cst",
            "code": "XY",
            "name": "Xenia Young",
            "designation": "Lecturer",
        })
        self.assertEqual(created.status_code, 201)
        teacher_id = created.get_json()["id"]

        updated = self.client.put(f"/api/teachers/{teacher_id}", json={
            "name": "Xenia Young-Smith",
        })
        self.assertEqual(updated.status_code, 200)
        self.assertEqual(updated.get_json()["name"], "Xenia Young-Smith")

        deleted = self.client.delete(f"/api/teachers/{teacher_id}")
        self.assertEqual(deleted.status_code, 200)
        self.assertEqual(self.client.get(f"/api/teachers/{teacher_id}").status_code, 404)


if __name__ == "__main__":
    unittest.main()
