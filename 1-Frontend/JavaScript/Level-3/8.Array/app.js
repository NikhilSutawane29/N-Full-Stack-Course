
// Array: array is a [linear Data Structure] and it's typeOf is [Object]
// let student1 = "aman";
// let student2 = "hay";
// let student3 = "nov";


// Ex:1
let students = ["aman", "rjat", "raj"];


// Ex:2
let info = ["Nikhil", 19, 89.9];  //mixed array


// Ex:3 
let newArr = []  //empty Array




// Ex:4 we can access array
console.log(info[0]);
// Output: 'Nikhil'

console.log(info[0][0]);
// Output: 'N'













// New Topic : we can do changes inside the array
// Ex:1
let fruits = ["apple", "Orange", "litchi"];
fruits[0] = "banana";
console.log(fruits);

// Output: ["banana", "Orange", "litchi"]

fruits[2] = "pinapple";
console.log(fruits);
// Output: ["banana", "Orange", "pinapple"]




// Ex:2
fruits[10] = "Mango";
console.log(fruits);
// our array index changes into 11 (last index[10] + 1)
// Output : ["banana", "Orange", "pinapple", empty7, "Mango"]
















// Array Methods : Push, Pop, Unshift, Shift:

// Ex:1 Push - push means add to end
let cars = ["audi", "BMW", "Mercedees", "Thar"];
console.log(cars.push("Toyota"));

// Output: ["audi", "BMW", "Mercedees", "Thar", "Toyota"] and it's length is 3





// Ex:2 Pop - delete from end and returns
let car = ["audi", "BMW", "Mercedees", "Thar"];
console.log(car.pop());

// Output: Thar - this can returns

console.log(car);
// Output: ["audi", "BMW", "Mercedees"]; - it can delete Thar






// Ex:3 Unshift - add to start
let carss = ["audi", "BMW", "Mercedees", "Thar"];
console.log(carss.unshift("xuv"));

// Output: [" xuv", audi", "BMW", "Mercedees", "Thar"]








// Ex:4 Shift - delete from start and returns it
// [1]
let spCar = ["a", "b", "c", "d"];
console.log(spCar.shift("a"));

// Output: ["b", "c", "d"] and returns a


// [2]
let followers = ["a", "b", "c"];
let blocked = followers.shift();
console.log(followers);

// Output: ["b", "c"];

console.log(blocked);
// Output: a
