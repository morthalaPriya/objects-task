let student={
    name: "priya",
    age: 23,
    height: 170,
    mobile: 1234567890,
    address:{
        city: "hyderabad",
        pincode: 12345
    }
};
console.log(student?.name);
console.log(student?.address?.city);