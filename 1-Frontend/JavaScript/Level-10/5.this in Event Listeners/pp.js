
// this in Event Listeners:

// Ex:1
let btn = document.querySelector("button");

btn.addEventListener("click", function() {
    console.log(this);  // btn = this
    // Or
    console.dir(this.innerText);  // print - clicke Me!

    // we can change the color when button clicked:
    this.style.backgroundColor = "blue";
});

/* OutPut:
when we click on a button it can display:
    <button>Click Me!</button>
*/









// Ex:2 we can use [this] when we have multiple elements:
// here we want to when we click on any element change the color of that element:
// We have 2 Options 

/*

// 1st option either select all elemnts indevidually:
let button = document.querySelector("button");
let p = document.querySelector("p");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");

button.addEventListener("click", function() {
    console.dir(this.innerText);  // this = button   
    this.style.backgroundColor = "blue";
});

p.addEventListener("click", function() {
    console.dir(this.innerText);  // this = p
    this.style.backgroundColor = "blue";
});

h1.addEventListener("click", function() {
    console.dir(this.innerText);  // this = h1
    this.style.backgroundColor = "blue";
});

h3.addEventListener("click", function() {
    console.dir(this.innerText);  // this = h3
    this.style.backgroundColor = "blue";
});


*/



 



// Correct Way of coding:

// 2nd option we do in short :
let button = document.querySelector("button");
let p = document.querySelector("p");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");

function changeColor() {
    console.dir(this.innerText);    // this = changeColor
    this.style.backgroundColor = "blue";
}

button.addEventListener("click", changeColor);

p.addEventListener("click", changeColor);

h1.addEventListener("click", changeColor);

h3.addEventListener("click", changeColor);
