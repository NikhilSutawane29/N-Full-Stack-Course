
// Spraed: we can spread an iterable[iterable means we can access individual elements like in an array, strings] into multiple values : we use (...) three dots

// Ex:1 : we want min value in an array
let arr = [1, 2, 3, 4, 5, 3, 4, 2, -1, -2, 45, 4];

// Math.min(arr[0], arr[1], arr[2], ... many)        instead of doing this we can do this :-

Math.min(...arr);  // in these three dots all individual elements can store

// Output: -2

Math.max(...arr);

// Output: 45

 



// EX:2 
console.log(arr);
// [1, 2, 3, 4, 5, 3, 4, 2, -1, -2, 45, 4] 

// we do this :-
console.log(...arr) 
// [1, 2, 3, 4, 5, 3, 4, 2, -1, -2, 45, 4] 


// for string:
// we do this :-
console.log("apnacollege");
// apnacollege

// we do this :-
console.log(..."apnacollege");
// a p n a c o l l e g e


















// New Topic:
// Spread - with Array Literals :

// Ex:1
let array = [1, 2, 3, 4, 5];
let newArr = [...array];

/* in browser:
array
(5) [1, 2, 3, 4, 5]

newArr
(5) [1, 2, 3, 4, 5]

newArr.push(6)
6
newArr
(6) [1, 2, 3, 4, 5, 6]

// No change in array
array
(5) [1, 2, 3, 4, 5]
*/




// Ex:2
let chars = [..."hello"];
// chars
// (5) ['h', 'e', 'l', 'l', 'o']







// Ex:3
let odd =  [1, 3, 5, 7];
let even = [2, 4, 6, 8];

let nums = [...odd, ...even]
// nums
// (8) [1, 3, 5, 7, 2, 4, 6, 8]
























// New Topic:
// Spread - with Object Literals:
// EX:1
const data = {
    email: "nikhilsutawane@gmail.com",
    password: "abcd",
};

// const dataCopy = {...data};
// dataCopy
// {email: 'nikhilsutawane@gmail.com', password: 'abcd'}


// we add additional properties:
const dataCopy = {...data, id: 123, country: "India"};
// dataCopy
// {email: 'nikhilsutawane@gmail.com', password: 'abcd', id: 123, country: "India"}








// EX:2 we convert array items into object
let arr1 = [1, 2, 3, 4, 5];  // in an array only val are there

let obj1 = {...arr1} // obj -> key:val
 

// obj1
// {0: 1, 1: 2, 2: 3, 3: 4, 4: 5}


// we store string
let obj2 = {..."hello"};


// obj2
// {0: 'h', 1: 'e', 2: 'l', 3: 'l', 4: 'o'}