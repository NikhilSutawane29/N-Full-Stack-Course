
// Practice: What will be the output :
let greet = "hello";     // Global Scope

function changeGreet() {
    let greet = "namaste"; // Function scope 
    console.log(greet);   // [second print] 'namaste' because it is in [function scope] function scope Vs Global Scope = Function Scope won.
    function innerGreet() {
        console.log(greet);   // this is [Lexical Scope] and this cannot print because we cannot call this innerGreet()
    }

    innerGreet(); // if we call this [Lexical Scope] then this can print 'namaste'
}

console.log(greet);  // [first print] 'hello' beacuse this is [Global Scope]
changeGreet(); 





/* Output:

    'hello'
    'namaste'
    'namaste'

*/