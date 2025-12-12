
// Promises: let's apply promises to our color callback hell:-  here we convert callback hell code into Promises:

/*
 Ex:1 - this is callback hell code:

let h1 = document.querySelector("h1");

function changeColor(color, delay, nextColorChange) {
    setTimeout(() => {
        h1.style.color = "color";

        if (nextColorChange) nextColorChange();
    }, delay);
}


changeColor("red", 1000, () => {
    changeColor("orange", 1000, () => {
        changeColor("blue", 1000, () => {
            changeColor("yellow", 1000, () => {
                changeColor("gray", 1000, () => {
                    changeColor("green", 1000);
                });
            });
        });
    });
});


*/






// Ex:2 we covert this previous callback hell code into promises:

let h1 = document.querySelector("h1");

function changeColor(color, delay) {

    // we create a new promise:
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            console.log(`color changed to ${color}!`);
            resolve("color changed");  // if color changed they can show this message - resolve("color changed");

        }, delay);
    });

}


// here we can do Promise chaining: Asynchronous.
changeColor("red", 1000) 
.then(() => {
    console.log("red color was completed");
    return changeColor("green", 1000);   // return promise here and below we apply then for this new promise
})
.then(() => {
    console.log("green color was completed");
    return changeColor("orange", 1000);  
})
.then(() => {
    console.log("orange color was completed");
    return changeColor("blue", 1000);
})
.then(() => {
    console.log("blue color was completed");
});





// Previous Output:
/* Output:
let requestPromise = changeColor("red", 1000);
undefined
requestPromise
Promise {<fulfilled>: 'color changed'}[[Prototype]]: Promise[[PromiseState]]: "fulfilled"[[PromiseResult]]: "color changed"

*/





// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("blue", 1000, () => {
//             changeColor("yellow", 1000, () => {
//                 changeColor("gray", 1000, () => {
//                     changeColor("green", 1000);
//                 });
//             });
//         });
//     });
// });