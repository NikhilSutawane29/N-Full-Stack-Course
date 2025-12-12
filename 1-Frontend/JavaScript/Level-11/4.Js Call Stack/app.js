
// Call Stack

/*
// Ex:1
function hello() {
    console.log("hello");
}

hello()   // we can call here

*/




// Ex:2
function hello() {
    console.log("inside hello func")
    console.log("hello");
}

function demo() {
    console.log("calling hello func")
    hello();
}

console.log("calling demo func");
demo();
console.log("done, bye!");


/* Output:
calling demo func
calling hello func
inside demo func
hello
done, bye!

*/













// New Topic: Visualizing Call stack:

// Ex:1
function one() {
    return 1;
}

function two() {
    return one() + one();
}

function three() {
    let ans = two() + one();
    console.log(ans);
}


 /* Output:
three();  -> call three here
3
undefined

*/












//  New Topic : BreakPoints: