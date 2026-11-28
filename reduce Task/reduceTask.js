// 1. Find Average:  Calculate the average of all elements in an array.

arr=[10, 20, 30, 40, 50]

// console.log("---using loop---")
// let sum=0;
// for (let num of arr){
//     sum+=num
// }
// console.log(`Avg of numbers in given array is ${sum/arr.length}`)

console.log("---using reduce HOF---")
let total=arr.reduce((ac,cv)=>{
    return ac+cv
})
console.log(`Avg od numbers in given array is ${total/arr.length}`)

// ---------------------------------------------------------------------------------


// 2. Count Positive Numbers: Count how many positive numbers are present in an array.
// arr=[-10, 20, -5, 30, 0, 40, -2]

// console.log("---using loop---")
// let count=0
// for (let num of arr){
//     if (num>0){
//         count++
//     }
// }
// console.log(`Number of positive numbers in arr is ${count}`)

console.log("---using reduce HOF---")
let count1=arr.reduce((ac,cv)=>{
    if (cv>0){
        return ac+1
    }
    return ac
},0)
console.log(`Number of positive numbers in arr is ${count1}`)

// ---------------------------------------------------------------------------------

// 3. Find the Most Frequent Element: Find the element that appears the maximum number of times in an array.
arr=[1, 2, 3, 2, 4, 2, 5, 3]

// console.log("---using loop---")
// let freq = {};
// for (let i = 0; i < arr.length; i++) {
//     if (freq[arr[i]]) {
//         freq[arr[i]]++;
//     } else {
//         freq[arr[i]] = 1;
//     }
// }
// let max = 0;
// let element = 0;
// for (let key in freq) {
//     if (freq[key] > max) {
//         max = freq[key];
//         element = key;
//     }
// }
// console.log(`Element ${element} that appears maximum number of times is ${max} `,)

console.log("---using reduce HOF---")
let freq1 = arr.reduce((ac, cv) => {
    if (ac[cv]) {
        ac[cv]++;
    } else {
        ac[cv] = 1;
    }
    return ac;
}, {});
let result = Object.entries(freq1).reduce((acc, cvv) => {
    if (cvv[1] > acc[1]) {
        return cvv;
    }
    return acc;
});
console.log(`Element ${result[0]} that appears maximum number of times is ${result[1]} `,)

// ---------------------------------------------------------------------------------

// 4. Count Even Numbers: Count how many even numbers are present in an array.
let arr=[10, 15, 20, 25, 30, 35]

// console.log("---using loop---")
// let count=0
// for (let num of arr){
//     if (num%2===0){
//         count++
//     }
// }
// console.log(`Count of even numbers in arr is ${count}`);

console.log("---using reduce HOF---")
let count1=arr.reduce((ac,cv)=>{
    if (cv%2===0){
        return ac+1
    }
    return ac
},0)
console.log(`Count of even numbers in arr is ${count1}`);

// ---------------------------------------------------------------------------------

// 5. Count Occurrences: Find the frequency of each element in an array.
let arr=[1, 2, 2, 3, 1, 4, 2, 3]

// console.log("---using loop---")
// let freq={}
// for (let num of arr){
//     if (freq[num]){
//         freq[num]=freq[num]+1
//     }else{
//         freq[num]=1
//     }
// }
// console.log("Frequency of each element in an array",freq)

console.log("---using reduce HOF---")
let freq1=arr.reduce((ac,cv)=>{
    if (ac[cv]){
        ac[cv]=ac[cv]+1
    }else{
        ac[cv]=1
    }
    return ac
},{})
console.log("Frequency of each element in an array",freq1)


// ---------------------------------------------------------------------------------

// 6. Find Second Largest: Find the second-largest element in an array using reduce().
let arr = [10, 50, 30, 80, 60];

let result = arr.reduce((ac, cv) => {
    if (cv > ac[0]) {
        ac[1] = ac[0];
        ac[0] = cv;
    } else if (cv > ac[1] && cv !== ac[0]) {
        ac[1] = cv;
    }
    return ac;
}, [-Infinity, -Infinity]);

console.log("Second Largest Element:", result[1]);


// ---------------------------------------------------------------------------------

// 7. Sum of Object Properties:
// Calculate the total marks of all students.

let students = [
    {name: "Rahul", marks: 80},
    {name: "Priya", marks: 90},
    {name: "Arjun", marks: 70}
];
// // let total = 0;
// // for (let i = 0; i < students.length; i++) {
// //     total = total + students[i].marks;
// // }
// // console.log(total); // 240

let result = students.reduce(function(acc, cv) {
    return acc + cv.marks;
}, 0);

console.log(result); // 240


// ---------------------------------------------------------------------------------

// 8. Calculate Total Cart Price
//Find the total price of all products in a shopping cart.
let cart = [
    {name: "Laptop", price: 50000},
    {name: "Mouse", price: 800},
    {name: "Keyboard", price: 1500}
];
// // let total = 0;
// // for (let i = 0; i < cart.length; i++) {
// //     total = total + cart[i].price;
// // }
// // console.log(total); // 52300

let result = cart.reduce(function(acc, cv) {
    return acc + cv.price;
}, 0);
console.log(result); // 52300


// ---------------------------------------------------------------------------------
// 9. Count Vowels
// Count the total number of vowels present in an array of strings.
let arr = ["javascript", "react", "python", "java"];

// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr[i].length; j++) {
//         if (arr[i][j] == "a" || arr[i][j] == "e" || arr[i][j] == "i" || arr[i][j] == "o" || arr[i][j] == "u") {
//             count++;
//         }
//     }
// }
// console.log(count); // 8

let result = arr.reduce(function(acc, cv) {
    let vowels = cv.split("").reduce(function(count, ch) {
        if (arr[i][j] == "a" || arr[i][j] == "e" || arr[i][j] == "i" || arr[i][j] == "o" || arr[i][j] == "u"){
            return count + 1;
        }
        return count;
    }, 0);
    return acc + vowels;
}, 0);
console.log(result); // 8