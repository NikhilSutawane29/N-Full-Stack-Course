
// Array Methods:

// Ex:1
let arr = [1, 2, 3, 4, 5];

let print = function(el) {
    console.log(el);
};

arr.forEach(print);

/* Output:
 1
 2
 3
 4
 5
*/


// Ex:2  same code we peint only function definition:
let arr1 = [1, 2, 3, 4, 5];

arr1.forEach(function(el) {
    console.log(el);
});

/* Output:
 1
 2
 3
 4
 5
*/



// Ex:3 same code for Arrow function
let arr2 = [1, 2, 3, 4, 5];

arr2.forEach((el) => {
    console.log(el);
})
/* Output:
 1
 2
 3
 4
 5
*/









// Ex:4 forEach for Objects:
let arr4 = [{
    name: "Nikhil",
    marks: 86
},
{
    name: "shradha",
    marks: 98
},
{
    name: "aman",
    marks: 98
}
];

arr4.forEach((student) => {
    console.log(student.marks);       // here student is object which prints only object but student.marks in this case marks can print
});

/* Output:
 86
 98
 98
*/