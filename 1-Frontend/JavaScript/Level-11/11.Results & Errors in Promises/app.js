
// Promises : promises are rejected and resolved with some data (valid results or errors):

// Ex:1
function saveToDb(data, success, failure) {

    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() *  10) + 1;
        if(internetSpeed > 4){
            resolve("success : data was saved");  // success and here "success : data was saved" -> result
        } else {
            reject("failure : data was not saved");   // failure and "failure : data was not saved" -> Error
        }
    });
}



saveToDb("apnaCollege")
.then((result) => {
    console.log("data1 saved.");
    console.log("result of promise: ",result);
    return saveToDb("helloWorld");  
}) 
.then((result) => {
    console.log("data2 saved.");
    console.log("result of promise: ",result);
    return saveToDb("Nikhil.S");  
})
.then((result) => {
    console.log("data3 saved.");
    console.log("result of promise: ",result);
})


.catch((error) => {
    console.log("promise was rejected");
    console.log("error of promise: ",error);
});





/* Output:

data1 saved.
 result of promise:  success : data was saved
 data2 saved.
 result of promise:  success : data was saved
 promise was rejected
 error of promise:  failure : data was not saved

*/