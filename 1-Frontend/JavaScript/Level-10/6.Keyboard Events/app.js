
// KeyBoard Events:

// Ex:1
/*
let btn = document.querySelector("button");

btn.addEventListener("click", function(event) {
    console.log(event);
    console.log("button clicked");
});

*/





/*

// Ex:2 - keydown, keyup, -> these is [events]
let input = document.querySelector("input");

btn.addEventListener("click", function(event) {
    console.log("key = ",event.key);     // we type a it shows a
    console.log("code = ",event.code);    // it shows code which is keyA
    console.log("button clicked");
});       // this event can give Keyborad events object




input.addEventListener("keydown", function() {
    console.log("key was pressed");       // when we press on a keyborad this print - key was pressed
});


// input.addEventListener("keyup", function() {
//     console.log("key was pressed");       // when we press on a keyborad this print - key was pressed
// });


*/


















// Ex:2 - Activity:
let input = document.querySelector("input");

input.addEventListener("click", function(event) {
    console.log("code = ",event.code);    // ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRight(R).

    // means when we press a key below activity can perform:
    if(event.code == "KeyU") {
        console.log("character moves forward");
    } else if(event.code == "KeyD") {
        console.log("character moves backward");
    } else if(event.code == "KeyL") {
        console.log("character moves left");
    } else if(event.code == "KeyR") {
        console.log("character moves right");
    } 
}); 
