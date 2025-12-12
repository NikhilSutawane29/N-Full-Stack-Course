
// Set Timeout: we set any timer and this is [in built] function
// setTimeout(function, timeout);


// Ex:1
console.log("hi there!");

setTimeout( () => {
    console.log("Apna College");
}, 3000);           // 3000 means (3 second)

console.log("Welcome to");


/*
Output:
 hi there!
 Welcome to
 Apna College  // this can print after 2 second

*/












// Set Interval: it can [wait and execute multiple times]:

// Ex:1
console.log("hi there!");

let id = setInterval( () => {
    console.log("Apna College");
}, 2000);           // 2000 means (2 second) and 'Apna College' multiple times after 2 sec

// we stop this by using [id] and use [clearInterval]
console.log(id);
clearInterval(id);    // stop the setInterval


/*
Output:
 hi there!
 1
 'Apna College' multiple times after 2 sec

*/
