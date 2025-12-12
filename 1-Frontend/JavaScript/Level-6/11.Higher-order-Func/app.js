
// Higher Order Functions:
// Ex:1 - user decide how many times Greet will print:

// this multipleGreet takes a function as an [Argument] and use that function in this.
function multipleGreet(func, count) {   // Higher Order Function
    for(let i=0; i<=count; i++) {
        func();
    }
}

let greet = function() {
    console.log("hello");
}

multipleGreet(greet, 1000);
// means print greet(hello) for 1000(count) times.



// OR


// in a single line 
multipleGreet(function() {console.log("namaste")}, 1000);
// print namaste for 1000 times


























// Higher Order Functions Returns:

// Ex:1
let odd = function(n) {
    console.log(!(n%2 == 0));
}
// here it returns true for odd and false for even - means (!(we enter 5(odd) Not equal to = 0)) , means (!(false)) but [not !] here wwhich converts [true]

/* Output: 
odd(5)
true

odd(7)
true

odd(12)
false
*/

let even = function(n) {
    console.log(n%2 == 0);
}
/* Output: 
even(4)
true

even(8)
true

even(9)
false
*/














// Ex:2
let func = function oddorevenFactory(request) {
    if(request == "odd") {
        return function(n) {
            console.log(!(n%2 == 0));
        } 

    } else if(request == "even") {
        return function(n) {
            console.log(n%2 == 0);
        } 

    } else {
        console.log("wrong reuqest");
    }
}

let request = "odd";    // even
// let request = "even";    


/*
Output:

func(3)
true 

func(4)
false 
*/








