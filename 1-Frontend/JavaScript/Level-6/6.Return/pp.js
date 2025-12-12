
// Return: in Notes we can write all in detail, so check there


// Ex:1  in previous we use [slice Method]:
let arr = [1, 2, 3, 4];
// undefined

console.log(arr);
// (4)[1, 2, 3, 4]

console.log(arr.slice(2, 4));
// (2) [3, 4]



// we store those [arr] in a [part]variable:
let part = arr.slice(2, 4);
// undefined

// arr.slice(2, 4) - this value can store in a [part] this variable
 
 console.log(part);
 // (2) [3, 4]  = this value can return by this function [arr.slice(2, 4)] which store in a [part var] and prints this value - [(2) [3, 4]]














 // Ex:2
 function sum(a, b) {
    return a+b;
 }

 // if we want to print value do this:-
 let s = sum(3, 4);
 console.log(s);
 // 7


 // OR:


 console.log(sum(3,4));
 //7


















 // Ex:3 Calculate 3 values :
 function calcSum(a, b) {
    return a+b;
 }



 console.log(sum(sum(1, 2), 3));
 //            sum(sum(3,   3))

 // Output: 6












 

 // Ex:4
 function calc(a, b) {
    console.log("hello");
    console.log("hello");
    return a+b;
    console.log("hello2");     // this will not Execute because this we write after [return keyword]
    
 }
 console.log(calc(1, 3));

 /* output:
 hello
 hello
 4
*/

// hello2 not Execute