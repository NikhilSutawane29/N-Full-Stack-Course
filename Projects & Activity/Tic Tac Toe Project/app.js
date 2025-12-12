
//  श्री गुरुदेव दत्त 
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


// Define first turns to play game (means first print X OR O)
let turnO = true;   // playerX, playerO



// store all wining patterns in Game like - horizozntal, vertical, diagonal and patterns starts from 0 to 8 we have 9 boxes.
const winPatterns = [
    // Horizontal Pattern wins
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Vertical Patterns wins
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonal Patterns wins
    [0, 4, 8],
    [2, 4, 6]
];




// function for reset button:
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};



// click events for all boxes:
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        
        // Player O turn
        if(turnO === true) {
            box.innerText = "O";
            turnO = false;
        } else {
        // Player X turn
            box.innerText = "X";
            turnO = true;
        }

        // we given this(disabled) because value cannot change when we click second time on button.
        box.disabled = true;

        checkWinner();
    });
});





// check for winner:
const checkWinner = () => {
    for(let pattern of winPatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "") {
            // all 3 positions have same value:
            if(pos1val === pos2val && pos2val === pos3val) {
                // winner is those we write first in [pos1] from them X or O:
                console.log("winner", pos1val);

                showWinner(pos1val);
            }
        }
    }
};




const showWinner = (winner) => {
    msg.innerText = `Congartulations, Winner is ${winner}`;

    // we can [visible] msg-container by reomove its hide class which we gave in [html code]
    msgContainer.classList.remove("hide");
    disabledBoxes();
};



// we create this function for disabled buttons after wins because when we win the game , but the game is continuously going on, So here we want to stop the game after winner is declared.
const disabledBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}



// we create enabled function for when our new game starts
const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}



// when we click our new game button our reset button can triggers:
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);