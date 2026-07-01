let student = {
    name: "Priya",
    age: 22,
    address: {
        city: "Hyderabad",
        state: "Telangana"
    }
};

let copiedStudent = {
    ...student
};

copiedStudent.address.city = "Chennai";

console.log("Original Object:");
console.log(student);

console.log("Copied Object:");
console.log(copiedStudent);