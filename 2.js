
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

    var sql = "CREATE TABLE vishu (Name varchar(15), roll int, percentage int)";


    con.query(sql, function(err, result) {

        if (err) throw err;

        console.log("Table created");

        con.end();

    });

});
