
// Arror Functions:

// Ex:1
const sum = (a, b) => {
    console.log(a + b);
};

/* 
output:
sum(2, 3)
5

sum(2, 34)
36
*/







// Ex:2
const cube = (n) => {
    return n*n*n; 
}

/* 
output:
cube(2)
8

cube(3)
27

// we store the cube value
let c = cube(2)
c 
8
*/









// Ex:3
const pow = (a, b) => {
    return a**b;
}
/* 
output:
pow(2, 4)
16

sum(2, 3)
8
*/














// if single Argument in our Arrow function our braces is optional like:
const calc = n => {
    return n*n*n;
};
/* 
output:
cube(2)
8

cube(3)
27

// we store the cube value
let c = cube(2)
c 
8
*/















// if no argument in arrow func:
const hello = () => {
    console.log("hello world");
};





















// New Topic in Arrow func :

// implicit return: Implicit(automatic) means only [one work only value can return] in this case we remove [return keyword].

// Ex:1
const mul = (a, b) => a * b;
// mul(2,3)
// 6



// Ex:2
const sum1 = (a, b) => a + b;



// Ex:3
const cube1 = (n) => n*n*n; 