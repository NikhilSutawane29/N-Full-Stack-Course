
// Promise Chaining: In this we give Multiple [then()] and only single [catch()]:

// Ex:1
function saveToDb(data, success, failure) {

    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() *  10) + 1;
        if(internetSpeed > 4){
            resolve("success : data was saved");  // success
        } else {
            reject("failure : data was not saved");   // failure
        }
    });
}


/*  this code looks like a Nesting:

saveToDb("apnaCollege")
.then(() => {
    console.log("data1 saved.");

    // here again we call saveToDb and this func also return Promise (resolve(then), or rejected(catch))
    saveToDb("helloWorld")
    .then(() => {
        console.log("data2 saved.")
    })
}) 

// if both not execute catch() can perform:
.catch(() => {
    console.log("promise was rejected");
});


*/








// This below code is same as previous code:
// OR we can also do this type and in this code we can Improved Version here.

saveToDb("apnaCollege")
.then(() => {
    console.log("data1 saved.");

    // here we save second data.
    return saveToDb("helloWorld");  // in this line save second data and return new promises.
}) 
// we write then for handling new promise:
.then(() => {
    console.log("data2 saved.");

    // here we save third data.
    return saveToDb("Nikhil.S");  // in this line save third data and return new promises.
})
// we write then for handling new promise:
.then(() => {
    console.log("data3 saved.");
})


.catch(() => {
    console.log("promise was rejected");
});