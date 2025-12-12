
// [1] Delete all occurences of 'num' 
let arr = [1,2,3,4,5,6,2,3];
let num = 2;

for(let i=0; i<arr.length; i++) {
    if(arr[i] == num) {
        arr.splice(i, 1);
    }
}

console.log(arr);  




// [2] find No. of digits in a Number
let number = 287152;
let count = 0;

let copy = number;
    
while(copy > 0) { 
    count++;
    copy = Math.floor(copy/10);
}

console.log(count); 







// [3] find sum of digits in a number
let num1 = 287152;
let sum = 0;

let cpy= num1;

while(cpy > 0) { 
     digit = cpy % 10;
     sum += digit;
     cpy = Math.floor(cpy/10);
}

console.log(sum);







// [4] Print factorial number n
let n = 5;
let factorial = 1;

for(let i=1; i<=n; i++) {
    factorial *= i;
}

console.log(`factorial of ${n} is ${factorial}`);









// [5] find the largest number in an array
let arr1 = [2, 5, 6, 4, 9, 4, 2];
let largest = 0;

for(let i=0; i < arr1.length; i++) {
    if(largest < arr1[i]) {
        largest = arr1[i];
    }
}

console.log(largest);