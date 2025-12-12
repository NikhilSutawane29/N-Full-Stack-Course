
// Comstant Arrays: when we give [constant array] value cannot do chages like we cannot create a new array like arr = [1,2,5] - Error in this our [arr] and constant it [arr] contains [address] 
// But we can do change/Operations on an array's [elements/values] like changes its length

// Ex:1
// we can do this
const arr = [1,2,3,4];
console.log(arr);
// (4) [1, 2, 3, 4]

console.log(arr.push(5));
// (5) [1, 2, 3, 4, 5]

console.log(arr.pop());
// (4) [1, 2, 3, 4]




// We cannot do this :
arr = [1,2,3];
// Error

arr = cars;
// Error