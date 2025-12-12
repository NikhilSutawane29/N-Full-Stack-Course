
// Setting up for Promises:

// Ex:1 - here we create a function which can store our data into database :- its just an example
function saveToDb(data) {

    // database save data depend on fast internet speed herewe create a random internet speed from 0 to 10 range:
    let internetSpeed = Math.floor(Math.random() *  10) + 1;
    if (internetSpeed > 4) {
        console.log("your data was saved : ", data);  
    } else {
        console.log("weak connection data was not saved");
    }

    saveToDb("apna college");
}


/* Output:
saveToDb("apna college")
 weak connection data was not saved
undefined
saveToDb("apna college")
 your data was saved :  apna college
undefined

*/











// Ex:2 - here we want to save this data in function, and in that we use callbacks:
function saveToDb(data, success, failure) {

    // database save data depend on fast internet speed herewe create a random internet speed from 0 to 10 range:
    let internetSpeed = Math.floor(Math.random() *  10) + 1;
    if (internetSpeed > 4) {
        success();  
    } else {
        failure();
    }


     // here we want first data execute then after second data execute:
    saveToDb(
        "apna college",
        () => {
            console.log("success: your data was saved");
           
            // here it is a success callback of second data:
            saveToDb(
                "hello world", 
                () => {
                console.log("success2 : data2 saved");

                // here thrid data we can store
                saveToDb("Nikhil.S", () => {
                    console.log("success3 : data3 saved");
                }, () => {
                    console.log("failure3 : weak connection data was not saved");
                })
                }, 

            // here it is a failure callback of second data:
                () => {
                console.log("failure2 : weak connection data was not saved");
            })
        }, 
        () => {
            console.log("failure: weak connection data was not saved");
        }
    );
}


