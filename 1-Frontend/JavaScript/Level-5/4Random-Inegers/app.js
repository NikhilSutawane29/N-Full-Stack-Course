
// Random-Integers:

// Ex:1 we want Numbers from 1 to 10, 
let step1 = Math.random();
console.log(step1);
// 0.366588898158835



// in that case we multiply with 10(like *10) because we want to 1 to 10 Numbers 
let step2 = step1 * 10;
console.log(step2);
// 2.222128972369666



// we want only [Decimal Number] we use math.floor:
let step3 = Math.floor(step2);
console.log(step3);
// 7



// Combine in a [single step]:
let step4 = Math.floor(Math.random() * 10);
console.log(step4);
// 4








// [Math.random Not Equal to =1] , so our Number can print (0 - 9), if we want to print Numbers from (1 - 10) we do (+1)
let step5 = Math.floor(Math.random() * 10) + 1;
console.log(step5);
// 6