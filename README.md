# DBMS Connectivity — Attendance System

Simple attendance system by Rahul K. Enter roll number, name, subject, total classes and attended classes; it calculates attendance percentage, eligibility (75% / 65% rules from `dbms/attendance.js`) and extra classes needed, and saves records.

Live website: https://rahulk1909.github.io/dbms-connectivity/

The live site runs in the browser and saves records in browser storage using the same fields as the MySQL `Attendance` table in `dbms/database.js`. The original Node.js + Express + MySQL version is in `dbms/app.js` and runs locally (see below).

## Programs

- `1.js` — Connect to MySQL and create the B2 database
- `2.js` — Create a table
- `3.js` — Insert student records
- `4.JS` — Express addition form
- `5.JS` — Express form with MySQL
- `6.js` — Display students from MySQL
- `7.js` — Registration form saving to MySQL
- `8.js` — Express multiplication form
- `student.js` — Student module example
- `dbms/` — Attendance management app (Express + MySQL)

## Run locally

```bash
npm install
```

Set your MySQL password (the code reads it from the environment):

```bash
# Windows PowerShell
$env:DB_PASSWORD="your_mysql_password"

# macOS / Linux
export DB_PASSWORD="your_mysql_password"
```

Then run any practical, for example:

```bash
node 1.js
node dbms/database.js
node dbms/app.js   # http://localhost:9000
```

Note: GitHub Pages cannot run Node.js or MySQL, so the live page is the browser version of the attendance system. The Node.js programs and MySQL database run on your own computer.
