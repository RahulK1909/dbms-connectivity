var http = require('http');
var express=require('express');
var bodyParser=require('body-parser');

var app=express();
var urlencodedparser = bodyParser.urlencoded({extended:true});

app.get('/home',function(req,res){
   var rr = "<html>";

    rr = rr + "<body>";

    rr = rr + "<form method='post' action='/multi'>";

    rr = rr + "first number" + "<input type='text' name='one' value=''>";

    rr = rr + "second number" + "<input type='text' name='two' value=''>";

    rr = rr + "<input type='submit' name='t1' value='multi'>";

    rr = rr + "</form>";

    rr = rr + "</body>";

    rr = rr + "</html>";

    res.send(rr);

});

app.post('/multi',urlencodedparser,function(req,res){
    var a = req.body.one;

    var b = req.body.two;

    a = parseInt(a);

    b = parseInt(b);

    var c = a * b;

    res.send("multi of " + a + " and " + b + " is " + c);

});
app.listen(9000, function() {
    console.log("Server is running...");
    console.log("Open this link: http://localhost:9000/home");
});