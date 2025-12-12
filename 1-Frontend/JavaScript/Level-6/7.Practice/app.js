
// Ex:1   Create a function that returns the sum of numbers from 1 to n:
function getSum(n) {
    let sum = 0;
    for(let i=1; i<=n; i++) {
        sum += i;
    }

    return sum;
}

getSum(3)
// 6 => 1+2+3
getSum(4)
// 10 => 1+2+3+4
getSum(100)
// 5050








// Ex:2  Create a function that returns the concatenation of all strings in an array:
let str = ["hi", "hello", "bye", "!"];

function concat(str) {
    let result = "";

    for(let i=0; i<str.length; i++) {
        result += str[i];   // here we can concat our string
    }

    return result;
}


concat(str);
// hihellobye!

