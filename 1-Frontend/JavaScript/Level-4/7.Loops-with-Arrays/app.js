
// Loops with Arrays:

// Ex:1
/*

let fruits = ["mango", "apple", "banana", "litchi", "orange"];

for(let i=0; i<fruits.length; i++) {
    console.log(i, fruits[i]);  // here [i] means index of fruits
}

*/

/* Output:  
 0 'mango'
 1 'apple'
 2 'banana'
 3 'litchi'
 4 'orange'

 */









 // Ex:2 print odd numbers index fruits
 /*

 let fruits = ["mango", "apple", "banana", "litchi", "orange"];

 for(let i=1; i<fruits.length; i = i+2) {
     console.log(i, fruits[i]);  // here [i] means index of fruits
 }

 */

/* Output:  
 1 'apple'
 3 'litchi'

 */ 







 // Ex:3 print even numbers index fruits
 /*
 
 let fruits = ["mango", "apple", "banana", "litchi", "orange"];

 for(let i=0; i<fruits.length; i = i+2) {
     console.log(i, fruits[i]);  // here [i] means index of fruits
 }

 */

/* Output:  
 0 'mango'
 2 'banana'
 4 'orange'

 */










  // Ex:4 fruits length changes
  /*
 
  let fruits = ["mango", "apple", "banana", "litchi", "orange"];
  fruits.push("pineapple");

  for(let i=0; i<fruits.length; i = i++) {
      console.log(i, fruits[i]);  // here [i] means index of fruits
  }

  */
  
/* Output:  
 0 'mango'
 1 'apple'
 2 'banana'
 3 'litchi'
 4 'orange'
 5 'pineapple'

 */













  // Ex:5 fruits length Reverse
 
  let fruits = ["mango", "apple", "banana", "litchi", "orange"];
  fruits.push("pineapple");

 for (let i = fruits.length-1; i >= 0; i--) {
    console.log(i, fruits[i]);
 }

 /* Output:
 5 'pineapple'
 4 'orange'
 3 'litchi'
 2 'banana'
 1 'apple'
 0 'mango'
 */