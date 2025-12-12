
// Ex:1 clac Average by using Arrow function:
let arr = [1, 2, 3, 4, 5, 6, 7];

const arrayAverage = (arr) => {
    let total = 0;
    for(let number of arr) {
        total += number;
    }
    return total / arr.length;
};

console.log(arrayAverage(arr));

/*
Total =  1 + 2 + 3 + 4 + 5 + 6 + 7 = 28
1+2+3+4+5+6+7=28
Length of the array = 7

Average =  28 / 7 = 4 28/7=4

So, the output will be:

4
Let me know if anything is unclear! 😊

*/







// Ex:2 write an arrow function named is Even() that takes a single number as argument and returns if it is even or not.
let num = 4;

const isEven = (num) => num % 2 == 0;







// 
let length = 4;
function callback() {
    console.log(this.length);
}

const object = {
    length: 5,
    method(callback) {
        callback()
    },
};

object.method(callback, 1, 2);

