// Student Score Management System

// array of students
let students = [
    {
        name: "Ada",
        score: 85,
        department: "Computer Science"
    },
    {
        name: "John",
        score: 45,
        department: "Software Engineering"
    },
    {
        name: "Mary",
        score: 72,
        department: "Information Technology"
    },
    {
        name: "Peter",
        score: 38,
        department: "Computer Science"
    },
    {
        name: "Grace",
        score: 91,
        department: "Data Science"
    },
    {
        name: "Samuel",
        score: 50,
        department: "Software Engineering"
    }
];

// add a new student using push()
students.push({
    name: "Blessing",
    score: 67,
    department: "Cybersecurity"
});

// checks if a student passed or failed
function checkResult(score) {
    if (score >= 50) {
        return "Passed";
    } else {
        return "Failed";
    }
}

// calculates and returns the average score of all students
function calculateAverage(list) {
    let total = 0;

    for (let i = 0; i < list.length; i++) {
        total = total + list[i].score;
    }

    return total / list.length;
}

// displays the details of a particular student
function displayStudentDetails(name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === name) {
            console.log("Name: " + students[i].name);
            console.log("Score: " + students[i].score);
            console.log("Department: " + students[i].department);
            console.log("Result: " + checkResult(students[i].score));
            return;
        }
    }

    console.log("No student found with the name " + name);
}

// filter() gets all students who passed
let passedStudents = students.filter(function (student) {
    return student.score >= 50;
});

// filter() gets all students who failed
let failedStudents = students.filter(function (student) {
    return student.score < 50;
});

// map() creates a new array with only the names
let studentNames = students.map(function (student) {
    return student.name;
});

// displays all students using a for loop
console.log("STUDENT SCORE MANAGEMENT SYSTEM");
console.log("");

console.log("All Students:");
for (let i = 0; i < students.length; i++) {
    let student = students[i];
    console.log(`${i + 1}. ${student.name} | Score: ${student.score} | Department: ${student.department} | ${checkResult(student.score)}`);
}

console.log("");
console.log("Students Who Passed:");
for (let i = 0; i < passedStudents.length; i++) {
    console.log(`${i + 1}. ${passedStudents[i].name} - ${passedStudents[i].score}`);
}

console.log("");
console.log("Students Who Failed:");
for (let i = 0; i < failedStudents.length; i++) {
    console.log(`${i + 1}. ${failedStudents[i].name} - ${failedStudents[i].score}`);
}

console.log("");
console.log("Class Average Score: " + calculateAverage(students));

console.log("");
console.log("Student Names:");
console.log(studentNames.join(", "));

console.log("");
console.log("Student Details:");
displayStudentDetails("Ada");
console.log("");
displayStudentDetails("John");
console.log("");
displayStudentDetails("Daniel");
