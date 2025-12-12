
// if Statements:
// Ex:1
let age = 23;
if(age >= 18) {
    console.log("you can vote");
    console.log("you can drive");
}

// output: you can vote and you can drive because age is 23 which  is >= 18



// Ex:2
console.log("before my if statement");
let age1 = 14;
if(age1 >= 18) {
    console.log("you can vote");
    console.log("you can drive");
}
console.log("after my if statement");

// output: 'after my if statement' this will print because age is 14 which < 18



// Ex:3 we create a variables inside [if statement]
let age2 = 24;
if(age2 >= 18) {
    console.log("you can vote");
    console.log("you can drive");
    // var
    let a = 5;
    console.log(5 * a)
}
// output: 25 because if condition is true age 24 which is >= 18




// Ex:4
let age3 = 14;
if(age3 >= 18) {
    console.log("you can vote");
    console.log("you can drive"); 
} 
if (age < 18) {
    console.log("you cannot vote")
}

 // output: print this 'you cannot vote' because age is 14 which is < 18




// Ex:5 
let firstName = "Nikhil"
if (firstName == "Nikhil") {
    console.log(`Welcome ${firstName}`);
}

// output: Welcome Nikhil


