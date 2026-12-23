
var http = require('http');

var express = require('express');

var app = express();

var bodyParser = require('body-parser');

var urlencodedParser =
    bodyParser.urlencoded({ extended: true });

app.get('/values', function(req, res) {

    var rr = "<html>";

    rr = rr + "<body>";

    rr = rr + "<form method='post' action='/addition'>";

    rr = rr + "first number" +
        "<input type='text' name='one' value=''>";

    rr = rr + "second number" +
        "<input type='text' name='two' value=''>";

    rr = rr + "<input type='submit' name='t1' value='Add'>";

    rr = rr + "</form>";

    rr = rr + "</body>";

    rr = rr + "</html>";

    res.send(rr);

});

app.post('/addition', urlencodedParser, function(req, res) {

    var a = req.body.one;

    var b = req.body.two;

    a = parseInt(a);

    b = parseInt(b);

    var c = a + b;

    res.send("sum of " + a + " and " + b + " is " + c);

});

app.listen(9000, function() {
    console.log("Server is running...");
    console.log("Open this link: http://localhost:9000/values");
});
