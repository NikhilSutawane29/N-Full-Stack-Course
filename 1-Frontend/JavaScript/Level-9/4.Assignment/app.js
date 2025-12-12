
// Qs1. Create a new input and button element on the page using JavaScript only.Set the text of button to “Click me”; 
let newInp = document.createElement("input");
let btn = document.createElement("button");

btn.innerText = "Click me";

document.querySelector("body").append(btn);
document.querySelector("body").append(newInp);









// Qs2. Add following attributes to the element :- Change placeholder value of input to “username” - Change the id of button to “btn” 
btn.setAttribute("id", "button");
newInp.setAttribute("placeholder", "username");








// Qs3. Access the btn using the querySelector and button id.Change the button backgroundcolor to blue and text color to white. 
let button = document.querySelector("#button");
button.classList.add("btnStyle");









// Qs4. Create an h1 element on the page and set its text to “DOM Practice” underlined. Change its color to purple. 
let h1 = document.createElement("h1");
h1.innerHTML = "<u>DOM Practice</u>";
document.querySelector("body").append(h1);
















// Qs5. Create a p tag on the page and set its text to “Apna College Delta Practice”, where Delta is bold. 
let p = document.createElement("p");
p.innerHTML = "Apna College <b>Delta</b> Practice";
document.querySelector("body").append(p);