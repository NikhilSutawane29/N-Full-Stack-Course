
// Ex:1 Write an Arrow function for square of n number

// const square = (n) => n * n;

// console.log(square(4));
// // 16




// Ex:2 write a function taht prints "Hello world" 5 times at intervals of 2s each
let id = setInterval(() => { 
    console.log("Hello world");
}, 2000);
//here in this we print "Hello world" for 5 times and it can takes 10sec to print print "Hello world" for 5 times:

// here we stop the Hello world after 5 times which takes 10sec:
setTimeout(() => {
    clearInterval(id);
    console.log("clear interval run");
}, 10000)


/*
 Output:
(5) Hello world
 clear interval run

*/