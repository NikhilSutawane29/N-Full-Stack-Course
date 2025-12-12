
// Array Refrences: 4
// It can store the address of an array and each and every array's address is different

// Ex:1  if we want to creat an array copy for changes occurs in both we creat this given in below section
let arr = ['a', 'b', 'c'];

let arrCopy =arr;

console.log(arr == arrCopy);
// true
console.log(arr === arrCopy);
// true
// true because both elements have same values




// w can do changes :
console.log(arr.push('d'));
// 4

console.log(arr);
// ['a', 'b', 'c', 'd']

console.log(arrCopy);
// ['a', 'b', 'c', 'd']


console.log(arrCopy.pop());
// 'd'

console.log(arrCopy);
// ['a', 'b', 'c']

console.log(arr);
// ['a', 'b', 'c']





// Ex:2
// if we want to creat an array copy for changes not occurs in both we creat this given in below section
console.log(arr);
// ['a', 'b', 'c']

arrCopy = ['a', 'b', 'c'];   // here we create a new array and [new array means new address]
// ['a', 'b', 'c']


console.log(arr.push('d'));
//4

console.log(arr);
// ['a', 'b', 'c', 'd']

console.log(arrCopy);
// ['a', 'b', 'c']  Not changes arrCopy value 