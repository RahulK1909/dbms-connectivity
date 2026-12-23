function student(name, roll, percentage) {

    console.log("Student Name: " + name);

    console.log("Roll Number: " + roll);

    console.log("Percentage: " + percentage);

}

module.exports = student;

var student = require('./student');

student("Vishu", 25, 85);