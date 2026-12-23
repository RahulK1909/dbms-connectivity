var mysql = require('mysql2');

var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD || "your_mysql_password"
});

con.connect(function(err) {

    if (err) throw err;

    console.log("Connected!");

    con.query("CREATE DATABASE B2", function(err, result) {

        if (err) throw err;

        console.log("Database created");

    });

});
