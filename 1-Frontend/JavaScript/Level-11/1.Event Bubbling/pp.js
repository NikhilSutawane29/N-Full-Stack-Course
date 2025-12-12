
// Event Bubbling:

/*

// Ex:1
let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", () => {
    console.log("div was clicked");
});

ul.addEventListener("click", () => {
    console.log("ul was clicked");
});


for(li of lis) {
    li.addEventListener("click", () => {
        console.log("li was clicked");
    });
}



Output:
we click on div:
div was clicked

we click on ul:
ul was clicked
div was clicked   // it also show its parent cliked

we click on li:
li was clicked
ul was clicked    // it also show its parent cliked
div was clicked   // it also show its parent cliked


*/













// Ex:2 - If we want to stop our evnt Bubbling:- we use [stop Propagation]  Propagation - means stop any changes:

let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", () => {
    console.log("div was clicked");
});

ul.addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("ul was clicked");
});


for(li of lis) {
    li.addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("li was clicked");
    });
}


/*
Output:
we click on div:
div was clicked

we click on ul:
ul was clicked

we click on li:
li was clicked

*/
