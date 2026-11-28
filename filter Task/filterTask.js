// 1. Filter Duplicate Elements
// Extract elements appearing more than once in an array. Return each duplicate only once.

//---normal approach----
// let arr = [10, 20, 30, 20, 40, 10, 50, 30];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let count = 0;
//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i] === arr[j]) {
//             count++;
//         }
//     }
//     let found = false;
//     for (let k = 0; k < result.length; k++) {
//         if (arr[i] === result[k]) {
//             found = true;
//             break;
//         }
//     }
//     if (count > 1 && found === false) {
//         result[result.length] = arr[i];
//     }
// }
// console.log(result);

// ---using filter----
let arr = [10, 20, 30, 20, 40, 10, 50, 30];
let result = arr.filter(function(cv, index) {
    return arr.indexOf(cv) === index &&
           arr.lastIndexOf(cv) !== index;

});
console.log(result);

// ----------------------------------------------------------------------------------------------------------

// 2. Filter Prime Numbers
// Filter and return only prime numbers from an array.

//---normal approach----
// let arr = [2, 4, 5, 8, 11, 15, 17, 20, 23];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let count = 0;
//     if (arr[i] > 1) {
//         for (let j = 1; j <= arr[i]; j++) {
//             if (arr[i] % j === 0) {
//                 count++;
//             }
//         }
//         if (count === 2) {
//             result[result.length] = arr[i];
//         }
//     }
// }
// console.log(result);

// ---using filter----
let arr = [2, 4, 5, 8, 11, 15, 17, 20, 23];
let isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};
let result = arr.filter(isPrime);
console.log(result); 


// ----------------------------------------------------------------------------------------------------------

// 3. Filter Palindrome Strings
// Filter words that read the same forward and backward.

//---normal approach----
// let arr = ["madam", "hello", "level", "world", "radar"];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     let rev = "";
//     for (let j = arr[i].length - 1; j >= 0; j--) {
//         rev = rev + arr[i][j];
//     }
//     if (arr[i] === rev) {
//         result[result.length] = arr[i];
//     }
// }
// console.log(result);

//---using filter---
let arr = ["madam", "hello", "level", "world", "radar"];
let result = arr.filter(function(cv) {
    let rev = cv.split("").reverse().join("");
    return cv === rev;
});
console.log(result);

// ----------------------------------------------------------------------------------------------------------

// 4. Filter Students
// Filter students whose marks are above 70 and age is below 22.
let students = [
    {name: "Rahul", marks: 85, age: 21},
    {name: "Priya", marks: 65, age: 20},
    {name: "Arjun", marks: 92, age: 23},
    {name: "Sneha", marks: 78, age: 19},
    {name: "Kiran", marks: 88, age: 21}
];

//---normal approach----
// let result = [];
// for (let i = 0; i < students.length; i++) {
//     if (students[i].marks > 70 && students[i].age < 22) {
//         result[result.length] = students[i];
//     }
// }
// console.log(result);

//---using filter---
let result = students.filter(function(cv) {
    return cv.marks > 70 && cv.age < 22;
});
console.log(result);

// ----------------------------------------------------------------------------------------------------------
// 5. Filter Products
// Filter products whose: - Price is below ₹2,000. - Rating is above 4. - Stock is available (true).
let products = [
    {name: "Laptop", price: 50000, rating: 4.5, stock: true},
    {name: "Mouse", price: 800, rating: 4.2, stock: true},
    {name: "Keyboard", price: 1500, rating: 3.8, stock: true},
    {name: "Headphones", price: 1800, rating: 4.5, stock: false},
    {name: "Speaker", price: 1200, rating: 4.3, stock: true}
];
//---normal approach----
// let result = [];
// for (let i = 0; i < products.length; i++) {
//     if (
//         products[i].price < 2000 &&
//         products[i].rating > 4 &&
//         products[i].stock === true
//     ) {
//         result[result.length] = products[i];
//     }
// }
// console.log(result);

//---using filter---
let result = products.filter(function(cv) {
    return cv.price < 2000 &&
           cv.rating > 4 &&
           cv.stock === true;
});
console.log(result);