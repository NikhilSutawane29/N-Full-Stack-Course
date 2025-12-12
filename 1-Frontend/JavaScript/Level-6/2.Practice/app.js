
// Prac:1 Create a function that prints a Poem
function printPoem() {
    console.log("Twinkle Twinkle little star");
    console.log("how i wonder what you are");
}

printPoem();












// Prac:2  
// Create a function to roll a dice & always display the value of the dice(1 to 6)
// when we roll a dice it always shows a random Number

/* let random = Math.floor(Math.random() * 6) + 1;
 console.log(random);    
*/
// By doing this, we get any random number between 1 to 6


// we create a function for that:
function rollDice() {
    let random = Math.floor(Math.random() * 6) + 1;
    console.log(random); 
}

rollDice();

// Output: By doing this, we get any random number between 1 to 6






// Func Arguments Baki: