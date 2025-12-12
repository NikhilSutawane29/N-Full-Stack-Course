
// Arguments:

// Ex:1
function printName(name) {
    // In this (name) is a variable
    console.log(name);
}

printName("Nikhil");
// Output - Nikhil 
// in this ("Nikhil") is a parameter


// and we can also any other name like:
printName("aman");
// Output - aman 

printName("Shradha");
// Output - shradha 











// Ex:2
function printInfo(name, age) {
    console.log(`${name}'s age is ${age}`);
}

printInfo("Nikhil", 18);
//Nikhil's age is 18

printInfo("Rajat", 19);
// Rajat's age is 19



printInfo("karan");
// karan's age is undefined

printInfo(14); 
// 14's age is undefined















// Ex:3
function sum(a,b) {
    console.log(a + b);
}

sum(1, 2);
// 3
sum(4, 5);
// 9
sum(127, 6989);
// 7116