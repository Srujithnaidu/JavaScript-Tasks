
// 1. Square and Cube
// Convert every number into an object containing its square and cube.

//---normal approach----
// let arr = [2, 3, 4, 5];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let obj = {
//         square: arr[i] * arr[i],
//         cube: arr[i] * arr[i] * arr[i]
//     };
//     result[result.length] = obj;
// }
// console.log(result);

//---using map----
let arr = [2, 3, 4, 5];
let result = arr.map(function(cv) {
    return {
        square: cv * cv,
        cube: cv * cv * cv
    };
});
console.log(result);

// ----------------------------------------------------------------------------------------------------------

// 2. Transform Strings
// Convert every word into uppercase and store its length.


//---normal approach----
// let arr = ["javascript", "react", "python", "java"];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let word = arr[i].toUpperCase();
//     let obj = {
//         name: word,
//         length: word.length
//     };
//     result[result.length] = obj;
// }
// console.log(result);

//---using map----
let arr = ["javascript", "react", "python", "java"];
let result = arr.map(function(cv) {
    return {
        name: cv.toUpperCase(),
        length: cv.length
    };
});
console.log(result);


// ----------------------------------------------------------------------------------------------------------

// 3. Extract Full Names
// Combine firstName and lastName of every employee.


//---normal approach----
// let employees = [
//     {firstName: "Rahul", lastName: "Sharma"},
//     {firstName: "Priya", lastName: "Reddy"},
//     {firstName: "Arjun", lastName: "Kumar"}
// ];
// let result = [];
// for (let i = 0; i < employees.length; i++) {
//     let fullName = employees[i].firstName + " " + employees[i].lastName;
//     result[result.length] = fullName;
// }
// console.log(result);

//---using map----
let employees = [
    {firstName: "Rahul", lastName: "Sharma"},
    {firstName: "Priya", lastName: "Reddy"},
    {firstName: "Arjun", lastName: "Kumar"}
];
let result = employees.map(function(cv) {
    return cv.firstName + " " + cv.lastName;
});
console.log(result);

// ----------------------------------------------------------------------------------------------------------

// 4. Update Student Results
// Add a result property. Marks 40 or above = "Pass", otherwise "Fail".

//---normal approach----
// let students = [
//     {name: "Rahul", marks: 85},
//     {name: "Priya", marks: 32},
//     {name: "Arjun", marks: 65}
// ];
// let result = [];
// for (let i = 0; i < students.length; i++) {
//     let status;
//     if (students[i].marks >= 40) {
//         status = "Pass";
//     }
//     else {
//         status = "Fail";
//     }
//     let obj = {
//         name: students[i].name,
//         marks: students[i].marks,
//         result: status
//     };
//     result[result.length] = obj;
// }
// console.log(result);

//---using map----
let students = [
    {name: "Rahul", marks: 85},
    {name: "Priya", marks: 32},
    {name: "Arjun", marks: 65}
];
let result = students.map(function(cv) {
    return {
        name: cv.name,
        marks: cv.marks,
        result: cv.marks >= 40 ? "Pass" : "Fail"
    };
});
console.log(result);


// ----------------------------------------------------------------------------------------------------------

// 5. Transform Product Prices
// Add 18% GST to every product price and store it in finalPrice.

//---normal approach----
// let products = [
//     {name: "Laptop", price: 50000},
//     {name: "Mouse", price: 800},
//     {name: "Keyboard", price: 1500}
// ];
// let result = [];
// for (let i = 0; i < products.length; i++) {
//     let gst = products[i].price * 18 / 100;
//     let finalPrice = products[i].price + gst;
//     let obj = {
//         name: products[i].name,
//         price: products[i].price,
//         finalPrice: finalPrice
//     };
//     result[result.length] = obj;
// }
// console.log(result);

//---using map----
let products = [
    {name: "Laptop", price: 50000},
    {name: "Mouse", price: 800},
    {name: "Keyboard", price: 1500}
];
let result = products.map(function(cv) {
    return {
        name: cv.name,
        price: cv.price,
        finalPrice: cv.price + (cv.price * 18 / 100)
    };
});
console.log(result);


// ----------------------------------------------------------------------------------------------------------

// 6. Character Increment
// Increment every character by one alphabet position.


//---normal approach----
// let arr = ["abc", "hero"];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let word = "";
//     for (let j = 0; j < arr[i].length; j++) {
//         let ch = arr[i][j];
//         let next = String.fromCharCode(ch.charCodeAt(0) + 1);
//         word = word + next;
//     }
//     result[result.length] = word;
// }
// console.log(result);

//---using map----
let arr = ["abc", "hero"];
let result = arr.map(function(cv) {
    let word = "";
    for (let ch of cv) {
        let next = String.fromCharCode(ch.charCodeAt(0) + 1);
        word = word + next;
    }
    return word;
});
console.log(result);

