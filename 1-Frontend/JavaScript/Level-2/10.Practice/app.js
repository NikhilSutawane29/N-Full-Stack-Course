

// Ex:1
// A "good string" is a string that starts with the letter 'a' & has a length > 3. Write a Program to find if a string is good or not

let str = "app";

if(str[0] === 'a' && str.length > 3) {
    console.log("yes this is a good string");
} else {
    console.log("not a good string");
}






// Ex:2
let num = 12;

//                   ______________true_____________
// _____true___       ____false____     ____true___
if((num%3 === 0) && ( (num+1 === 15) || (num-1 === 11) ) ) {
    console.log("safe");
} else {
    console.log("unsafe");
}

// output: safe(true)