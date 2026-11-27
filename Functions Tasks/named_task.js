// // Named function

// // ----------------------without input (argument) and without return------------------------

// // 1. Find the number of factors of a given number.
// function noOfFactors(){
//     let n=10
//     factors=0
//     for (let i=0;i<=n;i++){
//         if (n%i===0){
//             factors+=1
//         }
//     }
//     console.log(`No of Factors for given number ${n} are ${factors}`)
// }
// noOfFactors()
 

// // 2. Find the sum of digits of a given number 
// function SumOfDigits(){
//     let n=1256;
//     let origin=n;
//     let sum=0;
//     while (n>0){
//         let ld=n%10
//         sum+=ld
//         n=parseInt(n/10)
//     }
//     console.log(`Sum of Digits of a given number ${origin} is ${sum}`)
// }
// SumOfDigits()


// //  3. Check whether a given number is an Armstrong number or Not
// function ArmstrongNumber(){
//     let n=153;
//     let origin=n;
//     let sum=0;
//     count=0;
//     while (n>0){
//         count+=1
//         n=parseInt(n/10)
//     }
//     num=origin; 
//     while (num>0) {
//         let ld=num%10;                   
//         sum+=ld**count;            
//         num=parseInt(num/10);             
//     }

//     if (sum===origin){
//         console.log(`Given number ${origin} is Armstrong Number`)
//     }
//     else{
//         console.log(`Given number ${origin} is not Armstrong Number`)

//     }
// }
// ArmstrongNumber()


// // -----------------with input (argument) and without return---------------------------

// //  1.Check whether a given number is divisible by both 3 and 5
// function DivisibleorNot(n){
//     if (n%3===0 && n%5===0){
//         console.log(`Given number ${n} is divisible by both 3 and 5`)
//     }
//     else{
//         console.log(`Given number ${n} is not divisible by both 3 and 5`)
//     }
// }
// let n=15;
// DivisibleorNot(n)


// // 2. Check whether a given number is a Perfect Number
// function PerfectNumber(n){
//     let sum=0;
//     for (let i=1;i<n;i++){
//         if (n%i===0){
//             sum+=i
//         }
//     }
//     if (sum===n){
//         console.log(`Given number ${n} is Perfect NUmber`)
//     }else{
//         console.log(`Given number ${n} is not a Perfect NUmber`)
//     }
// }
// let n=28;
// PerfectNumber(n)



// // 3. Find all Perfect Numbers within a given range
// function PerfectNumbers(start, end) {
//     for (let n=start; n<=end;n++) {
//         let sum=0;
//         for (let i=1; i<n;i++) {
//             if (n%i===0) {
//                 sum+=i;
//             }
//         }
//         if (sum===n) {
//             console.log(`${n} is a Perfect Number`);
//         }
//     }
// }
// let start=1;
// let end=1000;
// PerfectNumbers(start, end);


// // -----------------without input (argument) and with return---------------------------

// // 1.Find the factorial of a given number 
// function Factorial(){
//     let n=5;
//     fact=1
//     for (let i=1;i<=n;i++){
//         fact*=i
//     }
//     return `Factorial of ${n} is ${fact}`
// }
// console.log(Factorial())


// // 2.Find the GCD of two given numbers
// function GCD() {
//     let a=12;
//     let b=18;
//     let gcd=1;
//     for (let i=1; i<=a && i<=b; i++){
//         if (a%i===0 && b%i===0) {
//             gcd = i;
//         }
//     }
//     return `GCD of ${a} and ${b} is ${gcd}`;
// }
// console.log(GCD());


// // 3.Find the sum of all prime numbers within a given range
// function sumOfPrimes() {
//     let start=1;
//     let end=10;     
//     let sum=0;
//     for (let i=start; i<=end; i++) {
//         let count=0;
//         for (let j=1;j<=i;j++){
//             if (i%j===0){
//                 count+=1
//             }
//         }
//         if (count===2){
//             sum+=i
//         }
//     }
//     return `Sum of prime in given range is ${sum}`;
// }
// console.log(sumOfPrimes());


// // -----------------with input (argument) and with return---------------------------

// // 1.Find the largest digit in a given number
// function LargestDigit(n){
//     let large=0;
//     let origin=n;
//     while (n>0){
//         let ld=n%10
//         if (ld>large){
//             large=ld
//         }
//         n=parseInt(n/10)
//     }
//     return `The largest digit in a given number ${origin} is ${large}`
// }
// let n=12584;
// console.log(LargestDigit(n));


// // 2.Check whether a given number is a palindrome
// function Palindrome(n){
//     let origin=n;
//     let rev=0;
//     while (n>0){
//         let ld=n%10;
//         rev=(rev*10)+ld;
//         n=parseInt(n/10);     
//     }
//     if (origin===rev) {
//         return `Given number ${origin} is a Palindrome`;
//     } else {
//         return `Given number ${origin} is not a Palindrome`;
//     }
// }
// let n=1221;
// console.log(Palindrome(n));


// 3.Check Whether given number is Spy number or not
function SpyNumber(n) {
    let origin=n;
    let sum=0;
    let product=1;
    while (n > 0) {
        let ld=n%10;  
        sum+=ld;         
        product*=ld;    
        n=parseInt(n/10);  
    }
    if (sum===product) {
        return `Given number ${origin} is a Spy Number`;
    }
    else {
        return `Given number ${origin} is not a Spy Number`;
    }
}
let n=123;
console.log(SpyNumber(n));
