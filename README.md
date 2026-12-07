# NHIT Smart College Timetable

The app manages departments, teacher records, subjects, classes, and weekly schedules. The browser interface remains vanilla HTML, CSS, and JavaScript. Flask serves the site and synchronizes its data with a relational database.

## Run locally in VS Code

Open this folder in VS Code, then run these commands in its PowerShell terminal:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python server.py
```

Open <http://127.0.0.1:5000>. Flask creates the database tables automatically. By default, the app uses `instance\nhit_college_db.sqlite3`, so it works without a MySQL installation. Opening `index.html` directly uses browser local storage and does not connect to the API.

## Use MySQL

Install and start MySQL Server, then create the database by running `database_setup.sql` with your MySQL client. In PowerShell, configure a connection URL before starting Flask:

```powershell
$env:NHIT_DATABASE_URL = "mysql+pymysql://nhit_user:YOUR_PASSWORD@127.0.0.1:3306/nhit_college_db?charset=utf8mb4"
python server.py
```

Use your own MySQL account and password; do not commit credentials. Alternatively, set `NHIT_DB_HOST`, `NHIT_DB_USER`, `NHIT_DB_PASSWORD`, and optionally `NHIT_DB_PORT` / `NHIT_DB_NAME`. SQLAlchemy creates the relational tables at startup. The first app load seeds the database with the department data; later edits are synchronized to it.

The schema includes departments, teachers, subjects, classes, timetable entries, timetable periods, teacher-subject and timetable-teacher associations, settings, and recent updates. Teacher and subject CRUD is available through the management interface. Unverified timetable codes remain editable records rather than being assigned fabricated identities.

To add data in the website, open **Customize College** in the left menu. Add a department with its full name and unique short code, then choose it in the department profile. Add teachers with unique codes, and add subjects by entering the teacher code(s) separated with `/` (for example, `AB/CD`). Use the Classes & sections section to create a class before adding timetable sessions for that department.

## Publish the static website on GitHub Pages

Push this project to a GitHub repository on the `main` or `master` branch, then set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow at `.github/workflows/deploy-pages.yml` publishes only `index.html`, `app.js`, `styles.css`, and `assets/`; it does not upload the database or Flask source.

GitHub Pages serves the browser interface only. On Pages, changes are stored in that visitor's browser and are not shared with other users. To use the shared database/API, run the Flask app locally or deploy it to a server that supports Python.

## Validate

```powershell
python -m unittest -v
python -m py_compile server.py test_server.py
```

The supplied schedule data is in `app.js`; no timetable reference images were present in the project folder during implementation.
