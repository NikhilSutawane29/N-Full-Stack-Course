
// More Events: we have two events Change event and input event:

/*

// Change event: works on <input>, <textarea>, <select>
// Ex:1 -> Change event this event cannot tarck small evnts like clicking a,b,c.
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();
})

let user = document.querySelector("#user");

// when our user's value can change below can trigger:
user.addEventListener("change", function() {
    console.log("input changed");
    console.log("final value = ", this.value);   // this = user
})


*/










/*


// Input event: this event fires when the value of an <input>, <select>, <textarea> elemnent has been changed.

// Input event this event can tarck small evnts like clicking a,b,c.

// Ex:2
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();
})

let user = document.querySelector("#user");

// when our user's value can change below can trigger:
user.addEventListener("change", function() {
    console.log("changed event");
    console.log("final value = ", this.value);   // this = user
})

user.addEventListener("change", function() {
    console.log("input event");
    console.log("final value = ", this.value);   // this = user
})



// Output: we write in a Notes check there:

*/











 








// Ex:3 Activity -> we want whatever we can write in a input this can go and type into our paragraph 
let input = document.querySelector("#text");
let p = document.querySelector("p");

input.addEventListener("input", function() {
    console.log(input.value);
    p.innerText = input.value;
})