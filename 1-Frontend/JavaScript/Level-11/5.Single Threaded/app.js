
// Single Threaded:


// This is Synchronous code or nature: means it can print the code line wise.
// Ex:1
let a = 25;
console.log(a);
let b = 10;
console.log(b);
console.log(a + b);

/*
Output: js print line wise:
 25
 10
 35
*/





// This is Asynchronous nature or code: means it cannot print the code. 
// Ex:2 - Js cannot wait for any request or Output  and in these wait process can do browser :
setTimeout(() => {
    console.log("apna college");
}, 2000);                  // after two sec this can print

console.log("hello....");           // first print 