
var mysql = require('mysql2');

var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password",
    database: "B2"
});

con.connect(function(err) {

    if (err) throw err;

    console.log("Connected!");

    var sql = `INSERT INTO Student(Name, roll, percentage)
    VALUES
    ('Sahana', 25, 60),
    ('Abc', 35, 90),
    ('xyz', 45, 80)`;

    con.query(sql, function(err, result) {

        if (err) throw err;

        console.log(result.affectedRows + " records inserted");

        con.end();

    });

});
