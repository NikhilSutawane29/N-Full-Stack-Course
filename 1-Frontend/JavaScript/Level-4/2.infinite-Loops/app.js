
// infinite Loops:
/*
// Ex:1
for (let i=1; i>=0; i++) {

}

// Ex:2
for(let i=1; i<=5; i++) {

}

// Ex:3
for(let i=1; ; i++) {

}

*/








// Practice
// Ex:1
// Print the Multiplication Table for 5:
for(let i = 5; i <= 50; i = i+5) {
    console.log(i);
}




// Ex:2 ask to User for print any table:
let n = prompt("write your number");  // response comes into string but we want to convert this string into number, so we can use [parseInt()]
n = parseInt(n);    // Now returns in number

for (let i = n; i <= n*10; i = i+n) {
    console.log(i);
}

