
// Try and Catch :
/* 
Try: - try can test a block of code if error occurs or not
Catch: - catch statement if errors occurs in a [try block] so in this case catch can executes its code
*/

// Ex:1
console.log("hello");
console.log("hello");
console.log(a); // here error occurs because a not defined 
// after error comes upper code will executed but below code cannot run 
console.log("hello2");
console.log("hello2");
console.log("hello2");









// Ex:2 we use try and catch for error occurs:
console.log("hello");
console.log("hello");
// let a = 5;
try {
    console.log(a); // here error occurs because a not defined 
} catch(err) {
    console.log("caught an error... a is not defined")   // it can catch the error can other code will executed and we can write in func format also like catch(err) our error can print.
    console.log(err);
}
console.log("hello2");
console.log("hello2");

/* Output:
 hello
 hello
 caught an error... a is not defined
 ReferenceError: a is not defined
    at app.js:27:17
 hello2
 hello2
*/