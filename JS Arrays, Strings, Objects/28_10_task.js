// // 
// // Reverse Strings: 
// // Reverse each string in the given array and store the reversed strings in a new array.

// // let arr = ["Hero", "Zero", "Abc", "Inno"];
// // let result = [];
// // for (let str of arr) {
// //     let rev = "";
// //     for (let i = str.length - 1; i >= 0; i--) {
// //         rev = rev + str[i];
// //     }
// //     result.push(rev);
// // }
// // console.log(result);

// // ---without using builtin method---
// let arr = ["Hero", "Zero", "Abc", "Inno"];
// let result = [];
// let j = 0;
// for (let str of arr) {
//     let rev = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         rev = rev + str[i];
//     }
//     result[j] = rev;
//     j++;
// }
// console.log(result);

// // -------------------------------------------
// // Palindrome Strings: 
// // Find all palindrome strings in the given array and store them in a new array.
// let arr = ["madam", "Hero", "level", "Zero", "radar"];
// let result = [];
// for (let str of arr) {
//     let rev = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         rev = rev + str[i];
//     }
//     if (str === rev) {
//         result.push(str);
//     }
// }
// console.log(result);

// // ----------------------------------------------------------

// // Convert to Uppercase: 
// // Convert each string in the given array to uppercase and store the results in a new array.
// let arr = ["Hero", "Zero", "Abc", "Inno"];
// let result = [];
// for (let str of arr) {
//     let upper = "";
//     for (let i = 0; i < str.length; i++) {
//         let ch = str[i];
//         let ascii = ch.charCodeAt(0);
//         if (ascii >= 97 && ascii <= 122) {
//             upper = upper + String.fromCharCode(ascii - 32);
//         } else {
//             upper = upper + ch;
//         }
//     }

//     result.push(upper);
// }
// console.log(result);

// // ----------------------------------------------------------

// // Count Vowels: 
// // Count the vowels in each string of the given array and display the count for each string.
// let arr = ["Hero", "Zero", "Abc", "Inno"];
// for (let str of arr) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         let ch = str[i].toLowerCase();
//         if (ch === "a" || ch === "e" || ch === "i" ||ch === "o" ||ch === "u") {
//             count++;
//         }
//     }
//     console.log(str + ": " + count);
// }

// // ----------------------------------------------------------

// // Store Vowel Counts in an Object: 
// // Create an object where each string is a key and its vowel count is the value.
// let arr = ["Hero", "Zero", "Abc", "Inno"];
// let result = {};
// for (let str of arr) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         let ch = str[i].toLowerCase();
//         if (ch === "a" ||ch === "e" || ch === "i" ||ch === "o" ||ch === "u") {
//             count++;
//         }
//     }
//     result[str] = count;
// }
// console.log(result);


// // ----------------------------------------------------------
// // Store Word Lengths in an Object: 
// // Create an object where each word in the given string is a key and its length is the value.
// let str = "Welcome to Javascript";
// let arr = str.split(" ");
// let result = {};

// for (let word of arr) {
//     result[word] = word.length;
// }

// console.log(result);