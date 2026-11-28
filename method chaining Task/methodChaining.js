
// 1. Even Number Squares
// Filter even numbers, calculate their squares, and print the results.

let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let result = arr.filter(function(cv) {
    return cv % 2 === 0;
}).map(function(cv) {
    return cv * cv;
});
console.log(result); // [4, 16, 36, 64]


// ----------------------------------------------------------------------------------------------------------

// 2. Transform Names
// Convert names into uppercase and filter names having more than 5 characters.

let names = ["Ram", "Rahul", "Priya", "John", "Krishna"];
let result = names.map(function(cv) {
    return cv.toUpperCase();
}).filter(function(cv) {
    return cv.length > 5;
});
console.log(result); // ["RAHUL", "KRISHNA"]


// ----------------------------------------------------------------------------------------------------------

// 3. Student Marks Processing
// Filter students scoring above 60 and extract their names.

let students = [
    {name: "Rahul", marks: 85},
    {name: "Priya", marks: 45},
    {name: "Arjun", marks: 75},
    {name: "Sneha", marks: 55},
    {name: "Kiran", marks: 90}
];
let result = students.filter(function(cv) {
    return cv.marks > 60;
}).map(function(cv) {
    return cv.name;
});
console.log(result); // ["Rahul", "Arjun", "Kiran"]


// ----------------------------------------------------------------------------------------------------------

// 4. Product Discount
// Apply a 10% discount and filter products whose discounted price is above ₹1,000.

let products = [
    {name: "Mouse", price: 800},
    {name: "Keyboard", price: 1500},
    {name: "Monitor", price: 12000},
    {name: "Speaker", price: 900}
];

let result = products.map(function(cv) {
    return {
        name: cv.name,
        discountedPrice: cv.price - (cv.price * 10 / 100)
    };
}).filter(function(cv) {
    return cv.discountedPrice > 1000;
});
result.forEach(function(cv) {
    console.log(cv.name + " - ₹" + cv.discountedPrice);
});

// Keyboard - ₹1350
// Monitor - ₹10800


// ----------------------------------------------------------------------------------------------------------

// 5. Employee Salary
// Filter employees with experience above 2 years and increase their salary by 10%.

let employees = [
    {name: "Rahul", salary: 30000, experience: 1},
    {name: "Priya", salary: 40000, experience: 3},
    {name: "Arjun", salary: 50000, experience: 5},
    {name: "Sneha", salary: 35000, experience: 2}
];

let result = employees.filter(function(cv) {
    return cv.experience > 2;
}).map(function(cv) {
    return {
        name: cv.name,
        salary: cv.salary + (cv.salary * 10 / 100),
        experience: cv.experience
    };
});

result.forEach(function(cv) {
    console.log(cv.name + " - ₹" + cv.salary);
});

// Priya - ₹44000
// Arjun - ₹55000


// ----------------------------------------------------------------------------------------------------------

// 6. Calculate Total Marks
// Filter students scoring above 60 and calculate their total marks using reduce().


let marks = [85, 45, 75, 55, 90];
let result = marks.filter(function(cv) {
    return cv > 60;
}).reduce(function(acc, cv) {
    return acc + cv;
}, 0);
console.log(result); // 250


// ----------------------------------------------------------------------------------------------------------

// 7. Calculate Total Cart Value
// Apply a 10% discount to every product and calculate the total discounted price using reduce().


let prices = [50000, 800, 1500];
let result = prices.map(function(cv) {
    return cv - (cv * 10 / 100);
}).reduce(function(acc, cv) {
    return acc + cv;
}, 0);
console.log(result); // 47070


// ----------------------------------------------------------------------------------------------------------

// 8. Count Products by Category
// Filter available products and count the products in each category using reduce().

let products = [
    {name: "Laptop", category: "Electronics", stock: true},
    {name: "Mouse", category: "Electronics", stock: true},
    {name: "Shirt", category: "Fashion", stock: false},
    {name: "Shoes", category: "Fashion", stock: true},
    {name: "Mobile", category: "Electronics", stock: false}
];
let result = products.filter(function(cv) {
    return cv.stock === true;
}).reduce(function(acc, cv) {
    if (acc[cv.category] === undefined) {
        acc[cv.category] = 1;
    }
    else {
        acc[cv.category]++;
    }
    return acc;
}, {});

console.log(result); // {Electronics: 2, Fashion: 1}

