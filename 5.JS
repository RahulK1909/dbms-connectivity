
var express = require('express');

var bodyParser = require('body-parser');

var mysql = require('mysql2');

var app = express();

var urlencodedParser =
    bodyParser.urlencoded({ extended: true });

// MySQL connection
var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password",
    database: "B2"
});

// GET route
app.get('/values', function(req, res) {

    var rr = "<html>";

    rr = rr + "<body>";

    rr = rr + "<form method='post' action='/thank'>";

    rr = rr + "Student Name: ";
    rr = rr + "<input type='text' name='one'><br>";

    rr = rr + "Roll Number: ";
    rr = rr + "<input type='text' name='two'><br>";

    rr = rr + "Percentage: ";
    rr = rr + "<input type='text' name='three'><br>";

    rr = rr + "<input type='submit' value='Submit'>";

    rr = rr + "</form>";

    rr = rr + "</body>";

    rr = rr + "</html>";

    res.send(rr);

});

// Connect to MySQL
con.connect(function(err) {

    if (err) throw err;

    console.log("Connected!");

});

// POST route
app.post('/thank', urlencodedParser, function(req, res) {

    var name = req.body.one;

    var roll = req.body.two;

    var percentage = req.body.three;

    var sql = "INSERT INTO Student(Name, roll, percentage) " +
              "VALUES (?, ?, ?)";

    con.query(sql, [name, roll, percentage],
        function(err, result) {

            if (err) throw err;

            res.write("Record inserted");

            res.end();

        });

});

app.listen(9000);
