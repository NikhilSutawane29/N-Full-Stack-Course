
// Promises: then() & catch():

// Promises will be fulfilled we use [then()] and if promises rejected we use [catch()]:

// Ex:1
function saveToDb(data, success, failure) {

    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() *  10) + 1;
        if(internetSpeed > 4){
            resolve("success : data was saved");  // success
        } else {
            reject("failure : data was not saved");   // failure
        }
    }) 
}

/*
let request = saveToDb("apnaCollege");  // request = promise object:

// we store this saveToDbPromise() into request:
request.then(() => {
    console.log("promise was resolved");
    console.log(request);
}) .catch(() => {
    console.log("promise was rejected");
})
*/


// OR we can also do this type instead of doing request variable:
saveToDb("apnaCollege").then(() => {
    console.log("promise was resolved");
}) .catch(() => {
    console.log("promise was rejected");
})








/* Output: only one can print either resolved or rejected:

promise was resolved
 Promise {<fulfilled>: 'success : data was saved'}[[Prototype]]: Promise
 [[PromiseState]]: "fulfilled"
 [[PromiseResult]]: "success : data was saved"

*/