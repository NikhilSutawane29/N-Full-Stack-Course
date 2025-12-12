
// Await keyword:

// Ex:1
function getNum() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            console.log(num);
        }, 1000);
    });
}

async function demo() {
    getNum();
}


/* Output:
when we call -> getNum();
they can print any random number from 1 to 10 suppose here it can generate (5)
they can print 5 after 1second.

*/









// Ex:2 if we want 3 random numbers:
function getNum() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            console.log(num);
        }, 1000);
    });
}

async function demo() {
    getNum();
    getNum();
    getNum();
}

/* Output: here 3 random numbers can print together after 1 second:
3
4
7

*/












// Ex:3 - but we want to print this numbers one by one which means first print (random num) and [after 1sec wait] (random num) and [after 1sec wait] (random num)-> this we want :
// So in that case we can use [await keyword]:
function getNum() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            console.log(num);
        }, 1000);
    });
}

// we creat async function for demo() beacuse we want to use await keyword.
async function demo() {
    await getNum();// wait 1sec and then print another.
    await getNum();// wait 1sec and then print another.
    await getNum();// wait 1sec and then print another.
    await getNum();// wait 1sec and then print another.
}



/* Output:
2  -> wait 1sec and then print another.
6  -> wait 1sec and then print another.
8  -> wait 1sec and then print another.
9  -> wait 1sec and then print another.
*/






















// Practice : we use awit keyword on color change previous code :
let h1 = document.querySelector("h1");

function changeColor(color, delay) {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = "color";
            resolve("color changed"); 
        }, delay);
    });
}

async function demo() {
    await changeColor("red", 1000);  // wait 1sec and then print another.
    await changeColor("orange", 1000);  // wait 1sec and then print another.
    await changeColor("blue", 1000);   // wait 1sec and then print another.
    changeColor("green", 1000);
}



/*
changeColor("red", 1000) 
.then(() => {
    console.log("red color was completed");
    return changeColor("green", 1000);  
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

*/