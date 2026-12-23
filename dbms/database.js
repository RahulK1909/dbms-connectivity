var mysql = require('mysql2');

// Connect to MySQL server
var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password"
});

// Connect
con.connect(function(err) {

    if (err) throw err;

    console.log("Connected to MySQL");

    // Create database
    con.query("CREATE DATABASE IF NOT EXISTS AttendanceDB", function(err) {

        if (err) throw err;

        console.log("Database created successfully");

        // Select database
        con.query("USE AttendanceDB", function(err) {

            if (err) throw err;

            // Create table
            var sql = `CREATE TABLE IF NOT EXISTS Attendance (
                roll INT PRIMARY KEY,
                name VARCHAR(50) NOT NULL,
                subject VARCHAR(50) NOT NULL,
                total_classes INT NOT NULL,
                attended_classes INT NOT NULL,
                percentage DECIMAL(5,2) NOT NULL,
                eligibility VARCHAR(30) NOT NULL,
                additional_classes INT NOT NULL
            )`;

            con.query(sql, function(err) {

                if (err) throw err;

                console.log("Attendance table created successfully");

                // Close connection
                con.end();
            });
        });
    });
});