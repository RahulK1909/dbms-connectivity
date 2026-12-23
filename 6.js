
var express = require('express');

var mysql = require('mysql2');

var app = express();

var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password",
    database: "B2"
});

con.connect(function(err) {

    if (err) throw err;

    console.log("Connected!");

});

app.get('/students', function(req, res) {

    var sql = "SELECT * FROM Student";

    con.query(sql, function(err, result) {

        if (err) throw err;

        var rr = "<html><body>";

        rr = rr + "<h2>Student Details</h2>";

        for (var i = 0; i < result.length; i++) {

            rr = rr + "<p>";

            rr = rr + "Name: " + result[i].Name + "<br>";

            rr = rr + "Roll: " + result[i].roll + "<br>";

            rr = rr + "Percentage: " +
                result[i].percentage;

            rr = rr + "</p><hr>";

        }

        rr = rr + "</body></html>";

        res.send(rr);

    });

});

app.listen(9000);
