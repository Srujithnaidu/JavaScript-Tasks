let laptop = {
    brand: "DELL",
    model: "vostro 5620",
    price: 71000,
    color: "Grey"
};

// all the values
console.log(laptop);

// using dot method
console.log(laptop.brand);
console.log(laptop.model);

// using square bracket method
console.log(laptop["price"]);
console.log(laptop["color"]);

// update data using dot method
laptop.brand = "Dell";

// update using square bracket method
laptop["model"] = "Inspiron 15";

console.log(laptop.brand);
console.log(laptop.model);

// delete the data from the object
delete laptop.color;
console.log(laptop["color"]);

// add the data
laptop.ram = "16GB";

// print all the values
console.log(laptop);



// -------------------------------------

let student = {
    name: "Rahul",
    rollNumber: 101,
    branch: "CSE",
    cgpa: 8.5
};

// print all the values
console.log(student);

// print the specific value using dot method
console.log(student.name);
console.log(student.rollNumber);

// print using square bracket method
console.log(student["branch"]);
console.log(student["cgpa"]);

// update the data using dot method
student.name = "Ravi";

// update the data using square bracket method
student["branch"] = "ECE";

// print the specific values
console.log(student.name);
console.log(student.branch);

// delete the data from the object
delete student.cgpa;
console.log(student["cgpa"]);

// add the data
student.college = "IARE";

// print all the values
console.log(student);