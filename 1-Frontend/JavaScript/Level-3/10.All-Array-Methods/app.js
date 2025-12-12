
// Array Methods:
// IndexOf:
// if index found = return(index)
// if index not found = return(-1)

// Ex:1
let primary = ["red", "yellow", "green", "blue"];
console.log(primary.indexOf("green"));
// Output: 3(indexOf green founded) 

console.log(primary.indexOf("Green"))
// Output: -1(indexOf Green not available in the array) 

console.log(primary.indexOf("Orange"))
// Output: -1(indexOf Green not available in the array) 






// Includes Method: 
// if includes found = return(true)
// if includes not found = return(false)
console.log(primary.includes("red"))
// Ouput: true

console.log(primary.includes("blCK"))
// Ouput: false











// Concatenation(concat) :

// Ex:1
let cars = ["audi", "bmw", "toyota", "Mercedees", "Rolls-Royal"];

let colors = ["red", "yellow", "green", "blue", "Orange"];

console.log(cars.concat(colors));

// Output: (10) ['audi', 'bmw', 'toyota', 'Mercedees', 'Rolls-Royal', 'red', 'yellow', 'green', 'blue', 'Orange']






// Reverse: changes in original array

console.log(cars.reverse());
// Output: (5) ['Rolls-Royal', 'Mercedees', 'toyota', 'bmw', 'audi']






















// Slice in Array: 
// it can copies a portion of an array (strating index, ending index) and this is an Optional we can also write this [colors.slice()] instead of this (strating index, ending index):
// (ending index) not include, so we give plus-One(+1)

// Ex:1
let color = ["red", "yellow", "green", "blue", "Orange"];
console.log(color.slice())
// Output : ["red", "yellow", "green", "blue", "Orange"];

console.log(color.slice(2, 3))
// Output : ["green"];

console.log(color.slice())
// Output : ["Orange"];

console.log(color.slice(color.length-1))
// Output : ["Orange"];

console.log(color.slice(color.length-3))
// Output : ['green', 'blue', 'Orange']




// Not valid parameters we pass:
console.log(color.slice(5))
// Output : [] empty array can return

console.log(color.slice(color.length))
// Output : [] empty array can return





// Pass Negetive Value:
console.log(color.slice(-2))
// Output :  ['blue', 'Orange']

console.log(color.slice(-3))
// Output :  ['green', 'blue', 'Orange']

























// Splice Method: it can changes in an Original Array
// removes/replaces/add elements in place
// splice(start, deletCount, item0...itemN)
// delteCount is Optional

// Ex:1
let colour = ["red", "yellow", "green", "blue", "orange", "pink", "white", "purple", "grey", "white", "shine", "aqua"];
console.log(colour.splice(4)) // we delete from 4th index to last index
// Output: ['orange', 'pink', 'white']

console.log(colour);
// Output: ['red', 'yellow', 'green', 'blue']

console.log(colour.splice(0, 1));  // start from 0th index and delete 1st index
// Output: 'red'  red we can delte

console.log(colour);
// Output : ['yellow', 'green', 'blue']

console.log(colour.splice(1, 2))
// Output: (2) ['green', 'blue']  start from 1th index and delete 2nd index
// Output: 'green', 'blue' we can delete from an array

console.log(colour);
// Output : ['yellow', 'green', 'blue']








// Add indexes in that:
console.log(colour.splice(0, 0, "Maroon", "black")) // add at 0th index
// Output: ['Maroon', 'black', 'yellow']



// we want to add new value on the place of (black)
console.log(colour.splice(1, 0, "Mercedees"));
// Output : ['Maroon', 'Mercedees', 'black', 'yellow']


// we want to delte Mercedees and add new value on the place of (Mercedees)
console.log(colour.splice(1, 1, "Gwgon"));
// Output : delte 'Mercedees' and add this ['Maroon', 'Gwg', 'black', 'yellow']
















// New:
// Sort : sort an array in ascending or descending order:

// Ex:1
let char = ['b', 'a', 'c', 'f', 'd'];
console.log(char.sort());

// Output: a,b,c,d,f


// Ex:2 Number are covert into strings and then they can sort:
let num = [99, 78, 45, 67, 84, 100];
console.log(num.sort());

// Output: [100, 45, 67, 78, 84, 99]
