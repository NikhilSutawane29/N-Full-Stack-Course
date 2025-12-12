
// Handling Rejections: see Notes.


/*

// Ex:1 - if an error comes in 
let h1 = document.querySelector("h1");

function changeColor(color, delay) {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            if( num > 3) {
                reject("Error appears here");
            }


            h1.style.color = color;
            console.log(`color changed to ${color}!`);
            resolve("color changed!"); 
        }, delay);
    });
}

async function demo() {
    await changeColor("red", 1000);  // wait 1sec and then print another.
    await changeColor("orange", 1000);  // wait 1sec and then print another.
    await changeColor("blue", 1000);   // wait 1sec and then print another.
    await changeColor("green", 1000);  // wait 1sec and then print another.

    let a = 5;
    console.log(a);
    console.log("new number = ",a + 3);
}

*/

/* OutPut:

demo();
Promise {<pending>}
[[Prototype]]: Promise
[[PromiseState]]: "rejected"
[[PromiseResult]]: "Error appears here"
app.js:19 color changed to red!
app.js:34 Uncaught (in promise) Error appears here
demo @ app.js:34
await in demo (async)
(anonymous) @ VM565:1


In this erro appers and after that other code will not execute.
*/




















// Ex:2 we use try and catch which can take the error and another code will execute.By doing this we can [Handle our Promise Rejection].
let h1 = document.querySelector("h1");

function changeColor(color, delay) {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            if( num > 3) {
                reject("Error appears here");
            }


            h1.style.color = color;
            console.log(`color changed to ${color}!`);
            resolve("color changed!"); 
        }, delay);
    });
}

async function demo() {
    try {
        await changeColor("red", 1000);  
        await changeColor("orange", 1000);  
        await changeColor("blue", 1000);   
        await changeColor("green", 1000); 
    
        let a = 5;
        console.log(a);
        console.log("new number = ",a + 3);
    } catch(err) {
        console.log("error caught");
        console.log(err);
    }

}


/* Output:

demo();
Promise {<pending>}[[Prototype]]: Promise[[PromiseState]]: "pending"[[PromiseResult]]: undefined
 color changed to red!
 color changed to orange!
 error caught
 Error appears here

*/
