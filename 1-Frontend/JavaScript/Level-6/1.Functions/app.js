
// Functions:

//Ex:1
function hello() {
    console.log("hello");
}
hello();   // here we call our func 
hello();
hello();
hello();
hello();
hello();

/* Output:
hello
hello
hello
hello
hello
hello
*/




// Ex:2
function printName() {
    console.log("apna college");
    console.log("Nikhil");
}

printName();

/* Output:
'apna college'
'Nikhil'
*/







// Ex:3 we use Loops in a function
function print1to5() {
    for(let i= 1; i <= 5; i++) {
        console.log(i);
    }
}

print1to5();

/* Output:
1
2
3
4
5
*/





// Ex:4 we use if and else in function
function isAdult() {
    let age = 18;
    if(age >= 18) {
        console.log("adult");
    } else {
        console.log("not adult");
    }
}

isAdult();