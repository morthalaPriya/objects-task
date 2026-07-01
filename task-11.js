let student = {
    name: "Priya",
    age: 22,
    course: "JavaScript"
};

let copiedStudent = {
    ...student
};

copiedStudent.age = 23;
copiedStudent.course = "React";

console.log("Original Object:");
console.log(student);

console.log("Copied Object:");
console.log(copiedStudent);