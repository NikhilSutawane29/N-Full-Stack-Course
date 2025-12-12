
// Guessing Game:
// user enters a max number & the tries to guess a random generated number 1 to max:
const max = prompt("Enter any max Number");
// console.log(max);



// Generate random number on the basis of that [max number]:
const random = Math.floor(Math.random() * max) + 1;
console.log(random);



// here user can Guess the Number:
let guess = prompt("Guess the number");




// we [while loop] when user can quit:
while (true) {
    if (guess == "quit") {
        console.log("user quit");
        break;
    }

    if (guess == random) {
        console.log("you are right, congrats!! random number was", random);
        break;
    } else if(guess < random) {
    // we give hints to user for guess the number:
        guess = prompt("your guess was to0 small.  please try again!");
    } else {
        guess = prompt("your guess was too large.  please try again!");
    }



    // else {
    //     guess = prompt("your guess was wrong. please try again!");
    // }
}


