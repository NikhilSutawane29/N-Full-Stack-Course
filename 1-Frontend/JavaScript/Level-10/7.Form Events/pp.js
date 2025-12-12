
// Form Events:

/*

// Ex:1
let form = document.querySelector("form");

form.addEventListener("submit", function() {
    alert("form Submitted");   // when we clcik on a Register button they can show this"form Submitted"
})

*/






// Ex:2
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();   // when we want to stop this /action we use - preventDefault()
    alert("form Submitted");   
})