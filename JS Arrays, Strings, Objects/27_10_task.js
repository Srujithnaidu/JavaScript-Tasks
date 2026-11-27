// // diff b/w Array and Set
// //Write the difference between Map and Object

//Remove duplicates from array without using any Predefined methods or Set
let arr = [10, 20, 10, 30, 20, 40];
let result = [];
for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < result.length; j++) {
        if (arr[i] === result[j]) {
            found = true;
            break;
        }
    }
    if (found === false) {
        result[result.length] = arr[i];
    }
}
console.log(result);

// ----------------------------------------------------------------


//Iterate Map ->for loop ,For of loop.
//for loop
let map1 = new Map();

map1.set("name", "SSRani");
map1.set("age", 22);
map1.set("city", "Nagarkurnool");

let keys = Array.from(map1.keys());
let values = Array.from(map1.values());

for (let i = 0; i < keys.length; i++) {
    console.log(keys[i], values[i]);
}
// ------------
//for of loop
for (let [key, value] of map1) {
    console.log(key, value);
}
// ----------------------------------------------------------------

//check whether keys() and Values() works with Map & Set or Not?
//Map
let map = new Map();

map.set("name", "SSRaja");
map.set("age", 22);
map.set("city", "Mahabubnagar");

console.log(map.keys());  //{ 'name', 'age', 'city' }
console.log(map.values()); //{ 'SSRaja', 22, 'Mahabubnagar' }

//Set
let set = new Set([10, 20, 30, 20]);

console.log(set.keys()); //{ 10, 20, 30 }
console.log(set.values()); // { 10, 20, 30 }