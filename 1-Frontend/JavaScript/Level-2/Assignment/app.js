
// [1] Create a number variable num with some value.Now, print “good” if the number is divisible by 10 and print “bad” if it is not.
let num = 20;

if (num % 10 == 0) {
    console.log("good");
} else {
    console.log("bad");
}



// [2] Take the user's name & age as input using prompts.Then return back the following statement to the user as an alert(by substituting their name & age) : name is age years old
// [Use template Literals to print this sentence]

let name1 = prompt("please enter your name");

let age = prompt("please enter your age");

alert(`${name1} is ${age} years old`);





// [3] Qs3.Write a switch statement to print the months in a quarter.Months in Quarter1: January, February, March Months in Quarter2: April, May, June Months in Quarter3: July, August, September Months in Quarter4: October, November, December [Use the number as the case value in switch]

let quater = 1;

switch (quater) {
    case 1:
        console.log("january, February, March");
        break;
    case 2:
        console.log("April, May, June");
        break;
    case 3:
        console.log("July, August, September");
        break;
    case 4:
        console.log("October, November, December");
        break;
    default:
        console.log("NOTAQUARTER!");
}






// [4] Qs4.A string is a golden string if  it starts with the character ‘A’ or ‘a’ and has a total length greater than 5. For a given string print if it is golden or not

let str = "Ashwariya";

if( (str[0] === "a" || str[0] === "A") && (str.length > 5) ) {
    console.log("golden string");
} else {
    console.log("not a golden string");
}







// [5] Write a proghram to find the largest 3 numbers
let a = 3;
let b = 20;
let c = 13;

if (a > b) {
    if (a > c) {
        console.log(a, "is largest");
    } else {
        console.log(c, "is largest");
    }
} else {
    if (b > c) {
        console.log(b, "is largest");
    } else {
        console.log(c, "is largest");
    }
}








// [6] Write a program to check if 2 numbers have the same last digit. Eg:32 and 47852 have the same last digit i.e.2
let num1 = 4732;
let num2 = 43642;

if ( (num1 % 10) === (num2 % 10) ) {
    console.log("same last digit which is", num1%10);
} else {
    console.log("not same last digit");
}