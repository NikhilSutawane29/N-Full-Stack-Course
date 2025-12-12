
// Callback Hell:

// Ex:1 - change color of heading after some time:
let h1 = document.querySelector("h1");

// We can do this :
function changeColor(color, delay, nextColorChange) {
    setTimeout(() => {
        h1.style.color = "color";

/*
         if nextColorChange() value is false, so in that case we don't want to execute colorjust like in this code in :

         changeColor("orange", 1000); [in this we can only give color, delay and we cannot add new callback means ()=>{} <- this we cannot add for change new color]. 

        changeColor("red", 1000, () => {
            changeColor("orange", 1000);
        });  - in that case color change into red and orange after that they cannot execute: 

        but we add after that

        changeColor("red", 1000, () => {
            changeColor("orange", 1000, () => {
                changeColor("blue", 1000);
    });
    });

*/
        if (nextColorChange) nextColorChange();
    }, delay);
}



// we can do this: here we give color, delay, nextColorChange: 
// [in this happens callback nesting and this nesting is called callback Hell]:

changeColor("red", 1000, () => {
    changeColor("orange", 1000, () => {
        changeColor("blue", 1000, () => {
            changeColor("yellow", 1000);
        });
    });
});











/*
// [2] way - In this each color depend on each color: this is not correct way of doing: 

changeColor("red", 1000);
changeColor("orange", 2000);
changeColor("blue", 3000);

*/





/* [1] way -  we cannot do this for each and every color:
// this three colors come after 1 sec delay:

setTimeout(() => {
    h1.style.color = "red";
}, 1000);

setTimeout(() => {
    h1.style.color = "orange";
}, 2000);

setTimeout(() => {
    h1.style.color = "green";
}, 3000);


*/