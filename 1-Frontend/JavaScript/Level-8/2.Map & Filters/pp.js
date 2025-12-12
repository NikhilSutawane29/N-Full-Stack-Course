
// Map: it creates a new array:

// Ex:1
let num = [1, 2, 3, 4, 5];

let double = num.map((el) => {
    return el * 2;
});

/* Output:
 double
(5) [2, 4, 6, 8, 10]
*/




// Ex:2
let students = [{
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

let gpa = students.map((el) => {
    return el.marks / 10;
});


/* Output:
 gpa
 (3) [8.6, 9.8, 9.8]
*/











// Filter: it can also creates a new array:

// Ex:1 print even numbers
let nums = [1, 2, 3, 4, 5, 6, 8, 45, 54];
let ans = nums.filter((el) => {
    // return el % 2 == 0;  // even -> true, odd -> false 
    return el % 2 != 0;   // if print odd do this :
});
















// Every: this method returns true only where all elements are return true 

// Ex:1 here we print only even numbers
[2, 4, 6].every((el) => el%2 == 0);
//true

//Ex:2 here we print only even numbers but we put odd number
[2, 4, 6, 3].every((el) => el%2 == 0);
// false

