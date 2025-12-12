
/*

// Ex:1
const mouseBox = document.querySelector("#mouseBox");

mouseBox.addEventListener("mouseout", () => {
    mouseBox.style.backgroundColor = "lightblue";
    mouseBox.textContent = "Mouse Left!";
})

mouseBox.addEventListener("mouseover", () => {
    mouseBox.style.backgroundColor = "coral";
    mouseBox.textContent = "Mouse over me!";
})


// 2. Key Press Event
document.addEventListener("keypress", (event) => {
    alert(`key ${event.key} pressed`);    // means we can press any key in our keyBorad they show -> key b pressed -> if we can press b :
});


// 3. Scroll Event
window.addEventListener("scroll", () => {
    console.log("You scrolled the page");
});


// 4. Load Event
window.addEventListener("load", () => {
    console.log("Page fully loaded");
    alert("Welcome! The page is fully loaded.");
});

*/












/*

// Ex:2
let btnColor = document.querySelector("button");

btnColor.addEventListener("click", () => {
    btnColor.style.backgroundColor = "green";
})

*/







// Create an input element on the page with a placeholder” enter your name” andan H2 heading on the page inside HTML. The purpose of this input element is to enter a user’s name so it should only input letters from a-z, A-Z and space (all other characters should not be detected). Whenever the user inputs their name, their input should be dynamically visible inside the heading. [Please note that no other character apart from the allowed characters should be visible in the heading]






// Ex:3
const input = document.querySelector("#text");
const heading = document.querySelector("#displayName");

// Event Listener for input event:
input.addEventListener("input", (event) => {
    let value = event.target.value;

// Allow only letters (a-z, A-Z) and space using regex:
value = value.replace(/[^a-zA-Z\s]/g, "");


// Update heading dynamically:
heading.textContent = `Your Name: ${value}`;

});



