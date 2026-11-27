// ----without input and without return----

// 1.second largest digit in a given number
let SecondLarge=function(){
    let n=1528;
    let second=-1
    let large=-1
    while (n>0){
        ld=n%10
        if (ld>large){
            second=large;
            large=ld
        }
        else if (ld>second && ld!==large){
            second=ld
        }
        n=parseInt(n/10)
    }
    console.log(`Second largest digit in a given umber is ${second}`);   
}
SecondLarge()


// 2.Check whether a given number is Duck number or Not
let DuckOrNot = function(){
    let n=1025
    let original=n;
    let found=false
    while (n>0){
        ld=n%10
        if (ld===0){
            found=true
        }
        n=parseInt(n/10)
    }
    if (found){
        console.log(`Given number ${original} is a Duck number.`);
    }else{
        console.log(`Given number ${original} is not a Duck number.`);
    }
}
DuckOrNot()


// 3. Find the difference between the largest and smallest digit.
let difference = function() {
    let n = 583920;
    let origin = n;
    let large = 0;
    let small = 9;
    while (n > 0) {
        let ld = n % 10;
        if (ld > large) {
            large = ld;
        }
        if (ld < small) {
            small = ld;
        }
        n = parseInt(n / 10);
    }
    console.log(`Difference between largest and smallest digit of ${origin} is ${large - small}`);
}
difference();



// ---------with input and without return----------------------

// 1. Find the number of occurrences of a particular digit.
const digitFrequency = function(n, digit) {
    let count = 0;
    let origin = n;
    while (n>0) {
        let ld = n % 10;
        if (ld === digit) {
            count++;
        }
        n = parseInt(n / 10);
    }
    console.log(`Digit ${digit} occurs ${count} times in ${origin}`);
}
let n = 1223334;
let digit = 3;
digitFrequency(n, digit);


// 2. Check whether the digits of a number are in ascending order.
let ascendingDigits=function(n) {
    let origin = n;
    let previous = n % 10;
    n=parseInt(n/10);
    let flag = true;
    while (n > 0) {
        let ld = n % 10;
        if (ld>previous) {
            flag = false;
            break;
        }
        previous = ld;
        n = parseInt(n / 10);
    }
    if (flag) {
        console.log(`Digits of ${origin} are in ascending order`);
    }
    else {
        console.log(`Digits of ${origin} are not in ascending order`);
    }
}
let n = 123456;
ascendingDigits(n);


// 3. Find the sum of digits at odd positions and even positions separately.
let positionDigitSum = function(n) {
    let origin = n;
    let position = 1;
    let oddSum = 0;
    let evenSum = 0;
    while (n > 0) {
        let ld = n%10;
        if (position % 2 === 0) {
            evenSum += ld;
        }
        else {
            oddSum += ld;
        }
        position++;
        n = parseInt(n/10);
    }
    console.log(`Number = ${origin}`);
    console.log(`Sum of digits at odd positions = ${oddSum}`);
    console.log(`Sum of digits at even positions = ${evenSum}`);
}

let n = 58392;
positionDigitSum(n);



// ------------without input and with return----------------------

// 1. Find the first repeated digit in a given number.
let firstRepeatedDigit = function() {
    let n=583932;
    let origin=n;
    let repeated=-1;
    while (n>0) {
        let digit=n%10;
        let temp=parseInt(n/10);
        while (temp>0) {
            let nextDigit = temp%10;
            if (digit===nextDigit) {
                repeated = digit;
                break;
            }
            temp = parseInt(temp / 10);
        }
        if (repeated !== -1) {
            break;
        }
        n = parseInt(n/10);
    }
    return `First repeated digit in ${origin} is ${repeated}`;
}
console.log(firstRepeatedDigit());


// 2. Find the first non-repeated digit in a given number.
let firstNonRepeatedDigit = function() {
    let n = 583932;
    let origin = n;
    let answer = -1;
    while (n > 0) {
        let digit = n % 10;
        let temp = origin;
        let count = 0;
        while (temp > 0) {
            if (temp%10 === digit) {
                count++;
            }
            temp = parseInt(temp / 10);
        }
        if (count === 1) {
            answer = digit;
            break;
        }
        n = parseInt(n / 10);
    }
    return `First non-repeated digit in ${origin} is ${answer}`;
}
console.log(firstNonRepeatedDigit());


// 3. Check whether a given number is a Happy Number.
const happyNumber = function() {
    let n = 19;
    let origin = n;
    while (n!==1 && n!==4) {
        let sum = 0;
        while (n > 0) {
            let ld = n % 10;
            sum += ld ** 2;
            n = parseInt(n / 10);
        }
        n = sum;
    }
    if (n === 1) {
        return `Given number ${origin} is a Happy Number`;
    }
    else {
        return `Given number ${origin} is not a Happy Number`;
    }
}
console.log(happyNumber());



// ---------with input and with return----------------------

// 1. Find the frequency of the most frequently occurring digit.
let maximumFrequency = function(n) {
    let origin = n;
    let maxFrequency = 0;
    let maxDigit = -1;
    for (let digit = 0; digit <= 9; digit++) {
        let temp = n;
        let count = 0;
        while (temp > 0) {
            let ld = temp % 10;
            if (ld === digit) {
                count++;
            }
            temp = parseInt(temp / 10);
        }
        if (count > maxFrequency) {
            maxFrequency = count;
            maxDigit = digit;
        }
    }
    return `Digit ${maxDigit} occurs maximum times (${maxFrequency}) in ${origin}`;
}
let n = 12233345;
console.log(maximumFrequency(n));


// 2. Find the product of all non-zero digits.
let productOfNonZeroDigits = function(n) {
    let origin = n;
    let product = 1;
    while (n > 0) {
        let ld = n % 10;
        if (ld !== 0) {
            product *= ld;
        }
        n = parseInt(n / 10);
    }
    return `Product of non-zero digits of ${origin} is ${product}`;
}
let n = 203405;
console.log(productOfNonZeroDigits(n));


// 3. Find the digital root of a given number.
let digitalRoot = function(n) {
    let origin = n;
    while (n >= 10) {
        let sum = 0;
        while (n > 0) {
            sum += n % 10;
            n = parseInt(n / 10);
        }
        n = sum;
    }
    return `Digital root of ${origin} is ${n}`;
}
let n = 9875;
console.log(digitalRoot(n));
