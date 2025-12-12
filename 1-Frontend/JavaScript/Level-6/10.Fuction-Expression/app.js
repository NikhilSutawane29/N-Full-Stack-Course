
// Fucntion Expression:  this function we store in a [variable] and it is called a nameless function.

let name = "Nikhil"; // we can defined function just like this by storing a function in a [variable]


// Ex:1
let sum = function(a, b) {
    return a + b;
}

console.log(sum(1, 3));  // we call that function by using its [variable name(sum)]
// output: 4
 




// Ex:2
let hello = function() {
    console.log("hello");
}

console.log(hello());
//Output: hello



// if we change the [value(func)] of [hello variable] :-
hello = function() {
    console.log("namaste");
}

console.log(hello());
//Output: namaste


