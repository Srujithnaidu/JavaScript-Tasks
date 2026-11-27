
// -----------without input and without return----------------------

// // 1. Find the number between 1 and N having the maximum number of divisors.
// let maximumDivisors = () => {
//     let n = 20;
//     let maxCount = 0;
//     let answer = 0;
//     for (let num = 1; num <= n; num++) {
//         let count = 0;
//         for (let i = 1; i <= num; i++) {
//             if (num % i === 0) {
//                 count++;
//             }
//         }
//         if (count > maxCount) {
//             maxCount = count;
//             answer = num;
//         }
//     }
//     console.log(`${answer} has the maximum number of divisors = ${maxCount}`);
// }
// maximumDivisors();


// // 2. Find the number between 1 and N having the maximum sum of digits.
// let maximumDigitSum = () => {
//     let n = 100;
//     let maxSum = 0;
//     let answer = 0;
//     for (let num = 1; num <= n; num++) {
//         let temp = num;
//         let sum = 0;
//         while (temp > 0) {
//             sum += temp % 10;
//             temp = parseInt(temp / 10);
//         }
//         if (sum > maxSum) {
//             maxSum = sum;
//             answer = num;
//         }
//     }
//     console.log(`Number = ${answer}`);
//     console.log(`Maximum digit sum = ${maxSum}`);
// }
// maximumDigitSum();


// // 3. Find all numbers within a range whose first and last digits are equal.
// let sameFirstLast = () => {
//     let start = 100;
//     let end = 500;
//     for (let num = start; num <= end; num++) {
//         let temp = num;
//         let last = temp % 10;
//         while (temp >= 10) {
//             temp = parseInt(temp / 10);
//         }
//         let first = temp;
//         if (first === last) {
//             console.log(num);
//         }
//     }
// }
// sameFirstLast();



// // ------------with input and without return----------------------

// // 1. Find the smallest number that can be formed by rearranging the digits.
// let smallestArrangement = (n) => {
//     let origin = n;
//     let result = 0;
//     for (let digit = 0; digit <= 9; digit++) {
//         let temp = n;
//         while (temp > 0) {
//             let ld = temp % 10;
//             if (ld === digit) {
//                 result = result * 10 + digit;
//             }
//             temp = parseInt(temp / 10);
//         }
//     }
//     console.log(`Smallest arrangement of ${origin} is ${result}`);
// }
// let n = 53142;
// smallestArrangement(n);


// // 2. Find the largest number that can be formed by rearranging the digits.
// let largestArrangement = (n) => {
//     let origin = n;
//     let result = 0;
//     for (let digit = 9; digit >= 0; digit--) {
//         let temp = n;
//         while (temp > 0) {
//             let ld = temp % 10;
//             if (ld === digit) {
//                 result = result * 10 + digit;
//             }
//             temp = parseInt(temp / 10);
//         }
//     }
//     console.log(`Largest arrangement of ${origin} is ${result}`);
// }
// let n = 53142;
// largestArrangement(n);


// // 3. Check whether two given numbers are Amicable Numbers.
// let amicableNumbers = (a, b) => {
//     let sumA = 0;
//     let sumB = 0;
//     for (let i = 1; i < a; i++) {
//         if (a % i === 0) {
//             sumA += i;
//         }
//     }
//     for (let i = 1; i < b; i++) {
//         if (b % i === 0) {
//             sumB += i;
//         }
//     }
//     if (sumA === b && sumB === a) {
//         console.log(`${a} and ${b} are Amicable Numbers`);
//     }
//     else {
//         console.log(`${a} and ${b} are not Amicable Numbers`);
//     }
// }
// let a = 220;
// let b = 284;
// amicableNumbers(a, b);



// // -------without input and with return----------------------

// // 1. Find the longest consecutive sequence of the same digit.
// let longestSameDigit = () => {
//     let n = 1222333444;
//     let origin = n;
//     let previous = -1;
//     let currentCount = 0;
//     let maxCount = 0;
//     let maxDigit = -1;
//     while (n > 0) {
//         let digit = n % 10;
//         if (digit === previous) {
//             currentCount++;
//         }
//         else {
//             currentCount = 1;
//             previous = digit;
//         }
//         if (currentCount > maxCount) {
//             maxCount = currentCount;
//             maxDigit = digit;
//         }
//         n = parseInt(n / 10);
//     }
//     return `Longest sequence is ${maxCount} consecutive ${maxDigit}s in ${origin}`;
// }
// console.log(longestSameDigit());


// // 2. Find the number of times a digit changes while traversing a number.
// let digitChanges = () => {
//     let n = 1122334455;
//     let origin = n;
//     let previous = n % 10;
//     n = parseInt(n / 10);
//     let changes = 0;
//     while (n > 0) {
//         let digit = n % 10;
//         if (digit !== previous) {
//             changes++;
//         }
//         previous = digit;
//         n = parseInt(n / 10);
//     }
//     return `Number of digit changes in ${origin} is ${changes}`;
// }
// console.log(digitChanges());


// // 3. Find the sum of numbers obtained by splitting a number
// // into all possible two-part combinations.
// let sumOfSplits = () => {
//     let n = 1234;
//     let origin = n;
//     let divisor = 10;
//     let sum = 0;
//     while (divisor < 10000) {
//         let right = n % divisor;
//         let left = parseInt(n / divisor);
//         if (left === 0) {
//             break;
//         }
//         sum += left + right;
//         divisor *= 10;
//     }
//     return `Sum of all two-part splits of ${origin} is ${sum}`;
// }
// console.log(sumOfSplits());



// // --------with input and with return----------------------

// // 1. Check whether a given number is an Automorphic Number.
// let automorphicNumber = (n) => {
//     let origin = n;
//     let square = n * n;
//     let temp = n;
//     let divisor = 1;
//     while (temp > 0) {
//         divisor *= 10;
//         temp = parseInt(temp / 10);
//     }
//     let lastPart = square % divisor;
//     if (lastPart === n) {
//         return `Given number ${origin} is an Automorphic Number`;
//     }
//     else {
//         return `Given number ${origin} is not an Automorphic Number`;
//     }
// }
// let n = 25;
// console.log(automorphicNumber(n));


// // 2. Find the frequency of the largest digit in a given number.
// let largestDigitFrequency = (n) => {
//     let origin = n;
//     let largest = 0;
//     let count = 0;
//     while (n > 0) {
//         let ld = n % 10;
//         if (ld > largest) {
//             largest = ld;
//         }
//         n = parseInt(n / 10);
//     }
//     n = origin;
//     while (n > 0) {
//         let ld = n % 10;
//         if (ld === largest) {
//             count++;
//         }
//         n = parseInt(n / 10);
//     }
//     return `Largest digit in ${origin} is ${largest} and it occurs ${count} times`;
// }
// let n = 583992;
// console.log(largestDigitFrequency(n));


// 3. Check whether a given number is a Disarium Number.
let disariumNumber = (n) => {
    let origin = n;
    let temp = n;
    let count = 0;
    let sum = 0;
    while (temp > 0) {
        count++;
        temp = parseInt(temp / 10);
    }
    temp = n;
    while (temp > 0) {
        let ld = temp % 10;
        sum += ld ** count;
        count--;
        temp = parseInt(temp / 10);
    }
    if (sum === origin) {
        return `Given number ${origin} is a Disarium Number`;
    }
    else {
        return `Given number ${origin} is not a Disarium Number`;
    }
}
let n = 135;
console.log(disariumNumber(n));