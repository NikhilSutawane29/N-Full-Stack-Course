
// Scope:

// Function Scope:  Those Varibales we can  defined, so we cannot access those variables outside the function
//Ex:1 
function calSum(a, b) {
    let sum = a + b;
}

calSum(1, 2);
console.log(sum);          // shows Error because [we declare a Variable inside the function and we print that variable outside the function that's why it shows error]





// Ex:2 
function calcSum(a, b) {
    let sum = a + b;

    console.log(sum);
}

calcSum(1, 2);
// output: sum print = 3











 
// Global Scope: it can use Everywhere
//  Those Varibales we can  defined, so we cannot access those variables outside the function, [so in this case we can defined another variable which have Same name] and this is known as [Global Scope].

let sum = 53;     // Global Scope 

function calSum(a, b) {
    let sum = a + b;    // Function Scope
    console.log(sum);  
}

calSum(1, 2);     // this print 3 = Function Scope
console.log(sum);    // this print 53 = Global Scope













// Block Scope:
// block means curly braces{} , Variables declared inside a block{} cannot be accessed from outside the block

//Ex:1
{
    let a = 25;
}

console.log(a);    // Error - because we accessed outside the block{}



// Ex:2
for(let i=0; i<=5; i++) {
    console.log(i); 
}

console.log(i)  // Error - because we accessed outside the block{}



//Ex:3
let age = 25;
if(age >= 18) {
    let str = "adult";
}

console.log(str);    // Error - because we accessed outside the block{}













// Lexical Scope: Nested functions concepts can use.
// Ex:1
function outerfunc() {
    let x = 4; 
    let y = 6;
    function innerFunc() {
        console.log(x);    // print 4
        console.log(y);    // print 6
    }

    innerFunc();
}




// but this is not possible:
function outerfunc() {  // Function Scope
    let x = 4; 
    let y = 6;
    function innerFunc() {   // Function Scope
        let a = 10;    // this cannot do
        console.log(x);    // print 4
        console.log(y);    // print 6
    }

    console.log(a);      
    innerFunc();
    outerfunc()    // shows Error because of this let a = 10  console.log(a) 
}

