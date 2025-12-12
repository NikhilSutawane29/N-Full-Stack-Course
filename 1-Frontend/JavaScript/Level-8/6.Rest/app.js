
// Rest: it can opposite of Spread:

// in this it can collect all arguments and store in a single arguments:

// Ex:1 
function sum(...args) {
    for(let i = 0; i < args.length; i++) {
        console.log("You gave us: ", args[i]);
    }
}

/*Output:
sum(1, 2)
You gave us: 1
You gave us: 2
 */




// Ex:2 we want sum of an array
function sum() {
    return arguments.reduce((sum, el) => sum + el);
}

/*Output:
sum(1, 2, 3)
Error we cannot apply array methods
 */



// By using an Rest we can apply array methods:
function sum(...args) {
    return args.reduce((sum, el) => sum + el);
}

/*Output:
sum(1, 2, 3)
6
 */











// Ex:3 find Minimum value
function min(msg, ...args) {
    console.log(msg);
    return args.reduce((min, el) => {
        if(min > el) {
            return el;
        } else {
            return min;
        }
    });
}


/*Output:
-> min("hello", 12, 445, -13, 45);
   hello
   -13

// in this output number can also count as string.
-> min(10, 12, 445, -13, 45)
    10
   -13
 */




