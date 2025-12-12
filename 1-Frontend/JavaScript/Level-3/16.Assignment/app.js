// Qs1.Write a JavaScript program to get the first n elements of an array.[n can be any positive number].For example:for array [7,9,0,-2] and n = 3 Print,[7,9,0] 
let arr = [7,9,0,-2];
let n = 3;
            
let ans = arr.slice(0, n);
console.log(ans);
// (3) [7, 9, 0]





// Qs2.Write a JavaScript program to get the last n elements of an array. [n can be any positive number].For example: for array[7,9,0,-2] and n = 3 Print, [9,0,-2].
let arr1 = [7,9,0,-2];
let n1 = 3;

let ans1 = arr1.slice(1);
console.log(ans1);
// (3) [9, 0, -2]








// Qs3.Write a JavaScript program to check whether a string is blank or not.
let str = prompt("please enter a string");

if(str.length == 0) {
    console.log("string is empty");
} else {
    console.log("String is not empty");
}









// Qs4.Write a JavaScript program to test whether the character at the given (character)index is lowercase
let str1 = "ApnaCollege";
let idx = 3;

if (str1[idx] == str1[idx].toLowerCase()) {
    console.log("char is lowercase");
} else {
    console.log("char is not a lowercase");
}









// [5] Write a JavaScript program to strip leading and trailing spaces from a string.
let str2 = prompt("please enter a string");
console.log(`original string = ${str2}`);
console.log(`string without spaces = ${str2.trim()}`);








// [6] Write a JavaScript program to check if an element exists in an array or not.
let arr2 = ["hello", 'a', 23, 43, 67, 58];
let item = 67;

if(arr2.indexOf(item) != -1) {
    console.log("element exists in array");
} else {
    console.log("element doesn't exists in array");
}