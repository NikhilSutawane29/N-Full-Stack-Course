
// Event Listeners:

// Ex:1 -> in this when we set properties on button like Onclick, so this value can be single and we want when we click button multiple events can perform so this is not possible in this:
/*
let btns = document.querySelectorAll("button");

// here only single event can happens: by using Onclick.
for(let btn of btns) {
    btn.onclick = sayHello;
    btn.onclick = sayName;
}

function sayHello() {
    alert("Hello!");
}

function sayName() {
    alert("Apna college");
}

*/





// Ex:2 we want when we click button multiple events can perform , Here we use -> Event Listeners like click, drag, keyboard press, etc.
let btns = document.querySelectorAll("button");

// here both events can happens by using addEventListener
for(let btn of btns) {
    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayName);

    // when we double click on any button :
    btn.addEventListener("dblclick", function() {
        console.log("you double clicked");
    });
}

function sayHello() {
    alert("Hello!");
}

function sayName() {
    alert("Apna college");
}


