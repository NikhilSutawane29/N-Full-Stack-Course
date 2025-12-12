
// Logical Operators:
// AND(&&): both and multiple and all conditions are true
let marks = 90;

if (marks >= 33 && marks >= 80) {
    console.log("pass");
    console.log("A+");
}
// in this case we can pass and our grade is A+ also because from them [both condition is true]







// OR(||): Only one condition is true or both condition is same 
let percentage = 75;

if (percentage >= 33 || percentage >= 80) {
    console.log("pass");
    console.log("A+");
}
// in this case we can pass and our grade is A+ also because from them [one condition is true]








// NOT(!): it can reverse the value when we write this like !(exp)
/*
    !true
-> false
    !false
-> true
    !(5 < 3)
-> true
 */

let cgpa = 75;

if(!(cgpa < 33)) {
    console.log("pass");
    console.log("A+");
}















// Combine Multiple Logical Operators :
let marks1 = 75;

if ((marks1 > 33 && marks1 <= 80) || !false) {
 // in this case executes from left to right
// (marks1 > 33 && marks1 <= 80) - true || !false means (true) 
// in this [both conditions are true] 
// final output: true

console.log("pass");
}


// let marks1 = 23; 
// also return [true] because (|| !false) this condition always returns true