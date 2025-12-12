
// Default Parametres: and this default Parameters always use in end.

// here we give default value if not assign => means we want to pass only value(1) for a and no any value for b : below we declare a default value for b.

// Ex:1
function sum(a, b = 2) {
    return a + b;
}

/* Output:
we give both value (a, b) which is sum(1, 4)
sum(1, 4)
5

we give only value for a which sum(1)
sum(1)
3  => in a code we give a default value to b which is (2)

*/






// Ex:2 No default value
function sum(a, b) {
    return a + b;
}

/* Output: 
sum(1)
NaN -> not a number -> beacuse b's value is [undefined]
*/






// Ex:3 
function sum(a = 1, b) {
    return a + b;
}

sum(1, 3);  // 4
sum(1);  // a = 1, b = undefined


// you can write this also
function sum(b, a = 1) {
    return a + b;
}
