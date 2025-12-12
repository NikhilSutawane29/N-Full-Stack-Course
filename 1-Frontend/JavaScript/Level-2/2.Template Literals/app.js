
// Template Literals:
/* 
Theory: `${}` [first our calculations can perform in this {}braces] after that They are used to add embedded (embedded means this calc place inside the string) expressions in a string.

 after that this string can print on a window with help of console.log() 

 Ex:

 let a = 5;
 let b = 10;

 console.log("Price is", a+b, "rupees");  // instead of doing this we can do this :-

 console.log(`Your pay ${a + b} rupees`);  // this we can use 

*/


let pencilPrice = 10;
let erasorPrice = 5;
// let output = "The total price is : " + (pencilPrice + erasorPrice) + " Rupees.";


// we want to small our string in that case we can use backTicks(``) instead of single and double quotes means we use this [backTicks] when we want to concanate(add) our (string) with (variables) or also concanate with some (expressions) in s
let output = `The total price is : ${pencilPrice + erasorPrice} Rupees.`;

console.log(output);