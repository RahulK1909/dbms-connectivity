
var express = require('express');
var mysql = require('mysql2');
var bodyParser = require('body-parser');

var app = express();

var urlencodedParser = bodyParser.urlencoded({ extended: true });

// MySQL connection
var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password",
    database: "B2"
});

// Connect to MySQL
con.connect(function(err) {
    if (err) throw err;
    console.log("Connected to MySQL");
});

// GET route - Display registration form
app.get('/send', function(req, res) {

    var rr = "<html>";
    rr += "<body>";

    rr += "<h2>Student Registration Form</h2>";

    rr += "<form method='POST' action='/thank'>";

    rr += "Roll Number: <input type='number' name='one'><br><br>";

    rr += "Percentage: <input type='number' name='two'><br><br>";

    rr += "Name: <input type='text' name='three'><br><br>";

    rr += "<input type='submit' value='Send'>";

    rr += "</form>";

    rr += "<br><a href='/students'>View All Students</a>";

    rr += "</body></html>";

    res.send(rr);
});

// POST route - Insert student details
app.post('/thank', urlencodedParser, function(req, res) {

    var roll = req.body.one;
    var percentage = req.body.two;
    var name = req.body.three;

    var sql = "INSERT INTO Student (Name, roll, percentage) VALUES (?, ?, ?)";

    con.query(sql, [name, roll, percentage], function(err, result) {

        if (err) throw err;

        console.log("Record inserted");

        res.send(
            "Record inserted successfully: " + name +
            "<br><br><a href='/students'>View All Students</a>"
        );

    });
});

// GET route - Display all student records
app.get('/students', function(req, res) {

    var sql = "SELECT * FROM Student";

    con.query(sql, function(err, result) {

        if (err) throw err;

        var html = "<html><body>";

        html += "<h2>All Students</h2>";

        html += "<table border='1' cellpadding='5'>";

        html += "<tr><th>Name</th><th>Roll</th><th>Percentage</th></tr>";

        result.forEach(function(row) {

            html += "<tr>";

            html += "<td>" + row.Name + "</td>";

            html += "<td>" + row.roll + "</td>";

            html += "<td>" + row.percentage + "</td>";

            html += "</tr>";

        });

        html += "</table><br>";

        html += "<a href='/send'>Go Back to Form</a>";

        html += "</body></html>";

        res.send(html);

    });
});

// Start server
app.listen(9000, function() {

    console.log("Server running at http://localhost:9000/send");

});
