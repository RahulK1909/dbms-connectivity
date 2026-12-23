
var express = require('express');
var mysql = require('mysql2');
var bodyParser = require('body-parser');

var calculateAttendance = require('./attendance');

var app = express();

var urlencodedParser = bodyParser.urlencoded({
    extended: true
});

// MYSQL CONNECTION
var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password",
    database: "AttendanceDB"
});

con.connect(function(err) {
    if (err) throw err;

    console.log("Connected to MySQL");

    app.listen(9000, function() {
        console.log("Server running at http://localhost:9000");
    });
});

// Prevent HTML injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(c) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c];
    });
}

// =============================================
// COMMON CSS
// =============================================

var css = `
<style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #8b5cf6;
    --secondary: #6366f1;
    --background: #0b1120;
    --card: #151e30;
    --border: #2b374d;
    --text: #f8fafc;
    --muted: #94a3b8;
    --green: #34d399;
    --red: #fb7185;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background:
        radial-gradient(circle at top left, #251747, transparent 40%),
        radial-gradient(circle at bottom right, #142c50, transparent 40%),
        var(--background);
    color: var(--text);
    min-height: 100vh;
}

/* NAVIGATION */

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 6%;
    background: rgba(11, 17, 32, 0.85);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(15px);
    flex-wrap: wrap;
    gap: 15px;
}

.logo {
    font-size: 26px;
    font-weight: 800;
    color: #c4b5fd;
}

.logo span {
    color: white;
}

.nav-links {
    display: flex;
    gap: 20px;
    align-items: center;
}

.nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}

.nav-links a:hover {
    color: #c4b5fd;
}

.connection {
    color: var(--green);
    background: rgba(52, 211, 153, 0.1);
    border: 1px solid rgba(52, 211, 153, 0.3);
    padding: 8px 14px;
    border-radius: 30px;
    font-size: 12px;
}

/* MAIN CONTAINER */

.container {
    max-width: 1150px;
    margin: 45px auto;
    padding: 0 22px;
    animation: fadeIn 0.6s ease;
}

.heading {
    text-align: center;
    margin-bottom: 35px;
}

.heading h1 {
    font-size: clamp(28px, 5vw, 42px);
    margin-bottom: 12px;
    background: linear-gradient(90deg, #ffffff, #a78bfa);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.heading p {
    color: var(--muted);
    line-height: 1.7;
}

/* CARD */

.card {
    background: rgba(21, 30, 48, 0.95);
    border: 1px solid var(--border);
    border-radius: 22px;
    padding: 32px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.form-card {
    max-width: 720px;
    margin: auto;
}

.card h2 {
    margin-bottom: 25px;
    font-size: 23px;
}

/* FORM */

.form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.full-width {
    grid-column: 1 / -1;
}

label {
    color: #cbd5e1;
    font-size: 14px;
    font-weight: 600;
}

input {
    width: 100%;
    background: #0f172a;
    color: white;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 14px;
    font-size: 15px;
    outline: none;
    transition: 0.3s;
}

input::placeholder {
    color: #64748b;
}

input:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15);
}

/* BUTTONS */

.btn {
    display: inline-block;
    background: linear-gradient(135deg, #8b5cf6, #6366f1);
    color: white;
    padding: 14px 24px;
    border: none;
    border-radius: 11px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
    text-align: center;
    transition: 0.3s;
}

.btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(139, 92, 246, 0.35);
}

.submit-btn {
    width: 100%;
    margin-top: 28px;
}

.btn-outline {
    background: transparent;
    border: 1px solid #8b5cf6;
    color: #c4b5fd;
}

.actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 28px;
}

/* RESULT DASHBOARD */

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    margin: 25px 0;
}

.stat-card {
    background: #172238;
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    text-align: center;
    transition: 0.3s;
}

.stat-card:hover {
    transform: translateY(-5px);
    border-color: var(--primary);
}

.stat-card p {
    color: var(--muted);
    font-size: 14px;
    margin-bottom: 12px;
}

.stat-card h2 {
    font-size: 32px;
    margin: 0;
    overflow-wrap: anywhere;
}

.purple {
    color: #a78bfa;
}

.green {
    color: var(--green);
}

.red {
    color: var(--red);
}

.blue {
    color: #60a5fa;
}

/* PROGRESS BAR */

.progress-section {
    margin: 30px 0;
}

.progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
    font-weight: 600;
}

.progress-track {
    height: 18px;
    background: #293449;
    border-radius: 20px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    border-radius: 20px;
    animation: progressAnimation 1s ease;
}

.progress-green {
    background: linear-gradient(90deg, #059669, #34d399);
}

.progress-red {
    background: linear-gradient(90deg, #e11d48, #fb7185);
}

/* STATUS */

.status {
    display: inline-block;
    padding: 8px 15px;
    border-radius: 30px;
    font-weight: 700;
    font-size: 13px;
    white-space: nowrap;
}

.eligible {
    background: rgba(52, 211, 153, 0.12);
    color: var(--green);
    border: 1px solid rgba(52, 211, 153, 0.3);
}

.not-eligible {
    background: rgba(251, 113, 133, 0.12);
    color: var(--red);
    border: 1px solid rgba(251, 113, 133, 0.3);
}

.student-details {
    background: #0f172a;
    border-radius: 14px;
    padding: 22px;
    line-height: 2.2;
}

.student-details strong {
    color: #a78bfa;
}

/* TABLE */

.table-wrapper {
    overflow-x: auto;
    border-radius: 12px;
}

table {
    width: 100%;
    border-collapse: collapse;
    min-width: 850px;
}

th {
    background: #29204c;
    color: #ddd6fe;
    padding: 17px 12px;
    font-size: 13px;
    text-transform: uppercase;
    text-align: center;
}

td {
    padding: 17px 12px;
    text-align: center;
    border-bottom: 1px solid var(--border);
    font-size: 14px;
}

tbody tr:nth-child(even) {
    background: #192338;
}

tbody tr:hover {
    background: #262d49;
}

.search-box {
    max-width: 400px;
    margin-bottom: 25px;
}

/* ERROR MESSAGE */

.error-card {
    max-width: 650px;
    margin: auto;
    text-align: center;
}

.error-card h2 {
    color: var(--red);
}

.error-card p {
    color: var(--muted);
    line-height: 1.8;
}

/* FOOTER */

footer {
    text-align: center;
    color: #64748b;
    padding: 30px 20px;
    font-size: 13px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes progressAnimation {
    from {
        width: 0;
    }
}

/* MOBILE RESPONSIVE */

@media (max-width: 650px) {

    .form-grid,
    .stats-grid {
        grid-template-columns: 1fr;
    }

    .card {
        padding: 22px;
    }

    nav {
        justify-content: center;
    }

    .container {
        margin: 25px auto;
    }

}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation: none !important;
        transition: none !important;
    }
}

</style>
`;

// =============================================
// COMMON HTML PAGE
// =============================================

function createPage(title, content) {

    return `
    <!DOCTYPE html>
    <html lang="en">

    <head>
        <meta charset="UTF-8">

        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${escapeHTML(title)} | AttendTrack</title>

        ${css}
    </head>

    <body>

        <nav>

            <div class="logo">
                Attend<span>Track</span>
            </div>

            <div class="nav-links">
                <a href="/">Dashboard</a>
                <a href="/students">Student Records</a>
            </div>

            <div class="connection">
                ● MySQL Connected
            </div>

        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            AttendTrack — Student Attendance Eligibility System
            <br>
            Powered by Node.js, Express and MySQL
        </footer>

    </body>
    </html>
    `;
}

// =============================================
// ERROR PAGE
// =============================================

function errorPage(res, code, message) {

    var content = `
        <div class="card error-card">

            <h2>Something went wrong</h2>

            <p>${escapeHTML(message)}</p>

            <div class="actions">
                <a href="/" class="btn">Back to Dashboard</a>
            </div>

        </div>
    `;

    return res.status(code).send(
        createPage("Error", content)
    );
}

// =============================================
// ROUTE 1: DISPLAY ATTENDANCE FORM
// GET /
// =============================================

app.get('/', function(req, res) {

    var content = `

        <div class="heading">

            <h1>Attendance Dashboard</h1>

            <p>
                Calculate student attendance, check examination
                eligibility and manage attendance records.
            </p>

        </div>

        <div class="card form-card">

            <h2>Student Information</h2>

            <form method="POST" action="/result">

                <div class="form-grid">

                    <div class="form-group">

                        <label for="roll">Roll Number</label>

                        <input
                            id="roll"
                            type="number"
                            name="roll"
                            min="1"
                            placeholder="Enter roll number"
                            required
                        >

                    </div>

                    <div class="form-group">

                        <label for="name">Student Name</label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="Enter full name"
                            required
                        >

                    </div>

                    <div class="form-group full-width">

                        <label for="subject">Subject</label>

                        <input
                            id="subject"
                            type="text"
                            name="subject"
                            placeholder="Example: Database Management System"
                            required
                        >

                    </div>

                    <div class="form-group">

                        <label for="totalClasses">
                            Total Classes Conducted
                        </label>

                        <input
                            id="totalClasses"
                            type="number"
                            name="totalClasses"
                            min="1"
                            placeholder="Example: 40"
                            required
                        >

                    </div>

                    <div class="form-group">

                        <label for="attendedClasses">
                            Classes Attended
                        </label>

                        <input
                            id="attendedClasses"
                            type="number"
                            name="attendedClasses"
                            min="0"
                            placeholder="Example: 34"
                            required
                        >

                    </div>

                </div>

                <button type="submit" class="btn submit-btn">
                    Calculate Attendance
                </button>

            </form>

            <div class="actions">

                <a href="/students" class="btn btn-outline">
                    View All Student Records
                </a>

            </div>

        </div>

        <script>

            const total = document.getElementById("totalClasses");
            const attended = document.getElementById("attendedClasses");

            total.addEventListener("input", function() {
                attended.max = total.value;
            });

        </script>

    `;

    res.send(createPage("Dashboard", content));
});

// =============================================
// ROUTE 2: CALCULATE AND STORE ATTENDANCE
// POST /result
// =============================================

app.post('/result', urlencodedParser, function(req, res) {

    var roll = Number(req.body.roll);

    var name = String(req.body.name ?? "").trim();

    var subject = String(req.body.subject ?? "").trim();

    var totalClasses = Number(req.body.totalClasses);

    var attendedClasses = Number(req.body.attendedClasses);

    // Validate student details

    if (
        !Number.isSafeInteger(roll) ||
        roll <= 0 ||
        name === "" ||
        subject === ""
    ) {
        return errorPage(
            res, 400, "Invalid student details."
        );
    }

    // Validate class counts

    if (
        req.body.totalClasses === "" ||
        req.body.attendedClasses === "" ||
        !Number.isInteger(totalClasses) ||
        !Number.isInteger(attendedClasses) ||
        totalClasses <= 0 ||
        attendedClasses < 0 ||
        attendedClasses > totalClasses
    ) {
        return errorPage(
            res,
            400,
            "Invalid classes! Attended classes cannot exceed total classes."
        );
    }

    // Calculate using attendance.js

    var result = calculateAttendance(
        totalClasses,
        attendedClasses
    );

    var percentage = Number(result.percentage);

    var eligibility = result.eligibility;

    var additionalClasses = result.additionalClasses;

    // INSERT INTO MYSQL

    var sql = `
        INSERT INTO Attendance
        (
            roll,
            name,
            subject,
            total_classes,
            attended_classes,
            percentage,
            eligibility,
            additional_classes
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    var values = [
        roll,
        name,
        subject,
        totalClasses,
        attendedClasses,
        percentage,
        eligibility,
        additionalClasses
    ];

    con.query(sql, values, function(err, dbResult) {

        if (err) {

            if (err.code === "ER_DUP_ENTRY") {

                return errorPage(
                    res,
                    409,
                    "Roll number already exists!"
                );
            }

            console.log(err);

            return errorPage(
                res, 500, "Database error."
            );
        }

        // Use eligibility returned by custom module

        var isEligible =
            String(eligibility).trim().toLowerCase() === "eligible";

        var statusClass = isEligible
            ? "eligible"
            : "not-eligible";

        var colorClass = isEligible
            ? "green"
            : "red";

        var progressClass = isEligible
            ? "progress-green"
            : "progress-red";

        // RESULT PAGE

        var content = `

            <div class="heading">

                <h1>Attendance Result</h1>

                <p>
                    Student attendance calculated and
                    saved successfully in MySQL.
                </p>

            </div>

            <div class="card">

                <h2>Student Details</h2>

                <div class="student-details">

                    <p>
                        <strong>Roll Number:</strong>
                        ${roll}
                    </p>

                    <p>
                        <strong>Student Name:</strong>
                        ${escapeHTML(name)}
                    </p>

                    <p>
                        <strong>Subject:</strong>
                        ${escapeHTML(subject)}
                    </p>

                </div>

                <div class="stats-grid">

                    <div class="stat-card">

                        <p>Total Classes</p>

                        <h2 class="purple">
                            ${totalClasses}
                        </h2>

                    </div>

                    <div class="stat-card">

                        <p>Classes Attended</p>

                        <h2 class="blue">
                            ${attendedClasses}
                        </h2>

                    </div>

                    <div class="stat-card">

                        <p>Attendance Percentage</p>

                        <h2 class="${colorClass}">
                            ${percentage.toFixed(2)}%
                        </h2>

                    </div>

                </div>

                <div class="progress-section">

                    <div class="progress-header">

                        <span>Attendance Progress</span>

                        <span class="${colorClass}">
                            ${percentage.toFixed(2)}%
                        </span>

                    </div>

                    <div class="progress-track">

                        <div
                            class="progress-fill ${progressClass}"
                            style="width: ${Math.max(0, Math.min(100, percentage))}%"
                        ></div>

                    </div>

                </div>

                <div class="stats-grid">

                    <div class="stat-card">

                        <p>Eligibility Status</p>

                        <span class="status ${statusClass}">
                            ${escapeHTML(eligibility)}
                        </span>

                    </div>

                    <div class="stat-card">

                        <p>Additional Classes Required</p>

                        <h2 class="${colorClass}">
                            ${escapeHTML(additionalClasses)}
                        </h2>

                    </div>

                    <div class="stat-card">

                        <p>Classes Missed</p>

                        <h2 class="purple">
                            ${totalClasses - attendedClasses}
                        </h2>

                    </div>

                </div>

                <div class="actions">

                    <a href="/" class="btn">
                        Enter Another Student
                    </a>

                    <a href="/students" class="btn btn-outline">
                        View All Records
                    </a>

                </div>

            </div>

        `;

        res.send(createPage("Attendance Result", content));
    });
});

// =============================================
// ROUTE 3: DISPLAY ALL STUDENT RECORDS
// GET /students
// =============================================

app.get('/students', function(req, res) {

    var sql = "SELECT * FROM Attendance ORDER BY roll";

    con.query(sql, function(err, result) {

        if (err) {

            console.log(err);

            return errorPage(
                res, 500, "Unable to retrieve records."
            );
        }

        var eligibleCount = result.filter(function(row) {

            return String(row.eligibility)
                .trim()
                .toLowerCase() === "eligible";

        }).length;

        var notEligibleCount = result.length - eligibleCount;

        var rows = "";

        result.forEach(function(row) {

            var isEligible =
                String(row.eligibility)
                    .trim()
                    .toLowerCase() === "eligible";

            var statusClass = isEligible
                ? "eligible"
                : "not-eligible";

            var colorClass = isEligible
                ? "green"
                : "red";

            rows += `

                <tr>

                    <td>${escapeHTML(row.roll)}</td>

                    <td>${escapeHTML(row.name)}</td>

                    <td>${escapeHTML(row.subject)}</td>

                    <td>${escapeHTML(row.total_classes)}</td>

                    <td>${escapeHTML(row.attended_classes)}</td>

                    <td class="${colorClass}">
                        ${Number(row.percentage).toFixed(2)}%
                    </td>

                    <td>

                        <span class="status ${statusClass}">
                            ${escapeHTML(row.eligibility)}
                        </span>

                    </td>

                    <td>${escapeHTML(row.additional_classes)}</td>

                </tr>

            `;
        });

        if (result.length === 0) {

            rows = `
                <tr>
                    <td colspan="8">
                        No attendance records available.
                    </td>
                </tr>
            `;
        }

        var content = `

            <div class="heading">

                <h1>Student Attendance Records</h1>

                <p>
                    View and search attendance records
                    stored in your MySQL database.
                </p>

            </div>

            <div class="stats-grid">

                <div class="stat-card">

                    <p>Total Records</p>

                    <h2 class="purple">
                        ${result.length}
                    </h2>

                </div>

                <div class="stat-card">

                    <p>Eligible Records</p>

                    <h2 class="green">
                        ${eligibleCount}
                    </h2>

                </div>

                <div class="stat-card">

                    <p>Not Eligible Records</p>

                    <h2 class="red">
                        ${notEligibleCount}
                    </h2>

                </div>

            </div>

            <div class="card">

                <h2>Attendance Database</h2>

                <input
                    type="search"
                    id="search"
                    class="search-box"
                    placeholder="Search by name, roll number or subject..."
                    aria-label="Search attendance records"
                >

                <div class="table-wrapper">

                    <table id="recordsTable">

                        <thead>

                            <tr>

                                <th>Roll</th>
                                <th>Name</th>
                                <th>Subject</th>
                                <th>Total Classes</th>
                                <th>Attended</th>
                                <th>Percentage</th>
                                <th>Eligibility</th>
                                <th>Additional Classes</th>

                            </tr>

                        </thead>

                        <tbody>
                            ${rows}
                        </tbody>

                    </table>

                </div>

                <div class="actions">

                    <a href="/" class="btn">
                        Back to Dashboard
                    </a>

                </div>

            </div>

            <script>

                document.getElementById("search")
                    .addEventListener("input", function() {

                        var searchValue = this.value.toLowerCase();

                        var rows = document.querySelectorAll(
                            "#recordsTable tbody tr"
                        );

                        rows.forEach(function(row) {

                            var text = row.textContent.toLowerCase();

                            row.style.display =
                                text.includes(searchValue)
                                ? ""
                                : "none";

                        });

                    });

            </script>

        `;

        res.send(createPage("Student Records", content));
    });
});
