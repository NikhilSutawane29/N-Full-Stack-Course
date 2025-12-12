
// Promises: we have two things -> resolve(success) and reject(failure).

// It mean Promises Object represents the eventual completion(success) or failure of an asynchronous operation and its resulting value:

// Ex:1 : this is asynchronous function and this function return Promise Object:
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
    
/*  Output:
saveToDb("apna college");
Promise {<fulfilled>: 'success : data was saved'}

saveToDb("apna college");
Promise {<rejected>: 'failure : data was not saved'}
[[Prototype]]: Promise
[[PromiseState]]: "rejected"
[[PromiseResult]]: "failure : data was not saved"

*/


