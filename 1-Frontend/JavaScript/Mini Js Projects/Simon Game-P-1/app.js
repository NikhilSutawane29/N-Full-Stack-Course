
// ॐ श्री गुरुदेव दत्त।









 
// Note: in this code we define [btn many times] but this [btn we define inside a function] so they can apply a function Scope and all this [btn are different in all functions] :






let gameSeq = [];     // we add here all colors
let userSeq = [];

// choose random button for flash
let btns = ["yellow", "red", "purple", "blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// step-1 start Game: when we press any key:
document.querySelector("keypress", function() {
    // in that case game starts at one time when we click any key 
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();  // means game can be started so increase our level
    }
});






// step-2 flashes our random button and level can be up(increase):

// flashes a button
// we flashes any button these comes in [argument-(btn)]

// backgroundColor - white
function gameFlash(btn) {
    btn.classList.add("flash");  // we create here new class

    // remove that flash class which's background-color(white) after button clicked and after that button's original background-color comes 
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}





// User flash: backgroundColor - green
function userFlash(btn) {
    btn.classList.add("userflash");  // we create here new class

    // remove that flash class which's background-color(green) after button clicked and after that button's original background-color comes 
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);
}






function levelUp() {
    userSeq = [];
    level++;  // level increase one step
    h2.innerText = `Level ${level}`;  // change h2 text - Just like this => Level 1

    // find random [indexs] from those colors of [btns] which we define from 0 to 3:
    let randIdx = Math.floor(Math.random() * 3);
    let randColor = btns[randIdx];    // btns[0] -> random index 


    // in this we can choose our [class name] with the help of [randColor] and with this we can select direct button:
    let randBtn = document.querySelector(`.${randColor}`); 
    

    // here console.log defines ->  which its index, color, and button
    console.log(randIdx);   // 0 
    console.log(randColor);  // yellow
    console.log(randBtn);   // This button -> <div class="btn yellow" type="button">3</div>


    gameSeq.push(randColor);     // after generating random color we push that in gameSeq:
    console.log(gameSeq);
    gameFlash(randBtn);
}





function checkAns(idx) {
    // console.log("curr level", level);
    // let idx =  level - 1;

    if(userSeq[idx] === gameSeq[idx]) {
        // console.log("same value");    if we have same value there are two cases 1st is we guess correct we are in middle and 2nd case is we in last index in that case Level will be Up means increase our level:

        if(userSeq.length === gameSeq.length) {
           setTimeout(levelUp, 1000); 
        }
    } else {
        h2.innerHTML = `Game over! Your score was <d>${level}</b><br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}







// we press any button after that they show any type of work, so that work we describe in this function: 
function btnPress() {
    // console.log("button was pressed");
    // console.log(this);   here this = those buton we clicked or press

    let btn = this;
    userFlash(btn);   // those button we clicked they goes into userFlash() function as an argument like this -> [userFlash(btn)] and apply flash process. -> those button we clicked they can flash

    // user color available in [btn].
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);   // means user Color can match with gameSeq?

    checkAns(userSeq.length-1);   // its idx we pass as a argument in checkAns(idx)
}


// we access all buttons those have [btn class]:
let allBtns = document.querySelectorAll(".btn");

for(let btn of allBtns) {
    btn.addEventListener("click", btnPress);    // when we press on any button they show ->button was pressed
}





// reset after Game is Over:
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}








// print its higest score: