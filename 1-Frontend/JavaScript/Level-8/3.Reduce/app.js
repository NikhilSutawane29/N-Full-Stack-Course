
// Reduce:

// Ex:1
let nums = [1, 2, 3, 4];
let finalVal = nums.reduce((res, el) => {
    console.log(res);
    return res + el;
});
console.log(finalVal);
/* Output: 10
1
3
6
10
*/


 
/* working of this code:
(res , el) => res + el
(0, 1)     => 1
(1, 2)     => 3
(3, 3)     => 6
(6, 4)     => 10

finalVal =10

*/













// Ex:2  find maximum number in an array:
/*
let arr = [1, 2, 3, 4, 5, 6, 9, 2];

let max = -1;

for(let i  = 0; i < arr.length; i++) {
    if(max < arr[i]) {
        max = arr[i];
    }
}

console.log(max)
*/



// we do this code using Reduce function  same code:
let arr = [1, 2, 3, 4, 5, 6, 9, 2];

let ans = arr.reduce((max, el) => {
    if(max < el) {
        return el;
    } else {
        return max;
    }
});

console.log(max);















// Practice Question:
// [1] ckeck all numbers in an array are multiples of 10 or not -> we use Every method
let num = [10, 20, 30, 40];

let answer = num.every((el) => el % 10 == 0);

console.log(ans);
//  true -> means all multiples of 10




// if we add 5 in an array
let num1 = [10, 20, 30, 40, 5];

let answer1 = num.every((el) => el % 10 == 0);

console.log(answer1);
//  false -> means all not multiples of 10









// [2] Create a function to find the minimum number in an array
/*
let number = [10, 20, 30, 40, 8];

let min = number.reduce((min, el) => {
    if(min < el) {
        return min;
    } else {
       return el;
    }
});

console.log(min);

*/


// Instead of doing this we can do this:
function getMin(number) {

    let min = number.reduce((min, el) => {
        if(min < el) {
            return min;
        } else {
           return el;
        }
    });

    return min;
}

let number = [10, 20, 30, 40, 8];

/* Output:
getMin(number);
8

// we can also create a new array 
getMin([1, 3, 4, -1]);
-1

*/