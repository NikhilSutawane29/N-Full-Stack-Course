
// DOM Events:

/* Inline events:
Ex:1
<button onclick="console.log('button was clicked');">Click Me</button>

*/




// Ex:2 how to handle Events like [Onclick events]
let btn = document.querySelector("button");  // we access our button
console.dir(btn);  // we print objects of button


/*
//means when click on button they prints or alert this 'button was clicked'. 
btn.onclick = function() {
    // console.log("button was clicked");
    alert("button was clicked");
};

*/



// we can also do this:
function sayHello() {
    alert("hello");
}

btn.onclick = sayHello;











// Ex:3  we can select multiple buttons if we have many buttons we select all buttons:
let btns = document.querySelectorAll("button");

for(btn of btns) {
    btn.onclick = sayHello;
}

function sayHello() {
    alert("Hello!");
}

















// New Topic:  On mouse Enter:

// it can used when we want to trigger on a mouse:

let btns1 = document.querySelectorAll("button");

for(btn of btns1) {
    btn.onclick = sayHello;

    // when you hover your pointer on a button they can print this "you entered a button":
    btn.onmouseenter = function() {
        console.log("you entered a button");
    };
    console.dir(btn);
}

function sayHello() {
    alert("Hello!");
}

