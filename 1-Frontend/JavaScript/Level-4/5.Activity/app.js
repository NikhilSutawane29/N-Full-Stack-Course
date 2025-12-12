
// Guess the favorite movie:
/*

const favMovie = "Avatar";

let guess = prompt("guess my favorite movie");  // here we ask to user for select correct favorite movie which is "Avatar" and we store in a [guess] variable

while( (guess != favMovie) && (guess != "quite") ) {
    guess = prompt("wrong guess please try again");
}

if(guess == favMovie){
    console.log("congrats!");
} else {
    console.log("you quit");
}



*/








// changes in code use break keyword :
const favMovie = "Avatar";

let guess = prompt("guess my favorite movie");  // here we ask to user for select correct favorite movie which is "Avatar" and we store in a [guess] variable

while((guess != favMovie)) {
    if(guess == "quit") {
        console.log("you quit");
        break;
    }
    guess = prompt("wrong guess please try again");
}


if(guess == favMovie){
    console.log("congrats!");
} else {
    console.log("you quit");
}
