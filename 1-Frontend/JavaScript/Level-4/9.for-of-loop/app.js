
// for of loop:

// Ex:1
let fruits = ["mango", "apple", "banana", "litchi", "pineapple"];


// we can give any variable name
//   var      arr_name  
for(fruit of fruits) {
    console.log(fruit);
}
/* Output :
 mango
 apple
 banana
 litchi
 pineapple
 */




// Ex:2
for (char of "apnaCollege") {
    console.log(char);
}
 
/* Output:
 a
 p
 n
 a
 C
 o
 l
 e
 g
 e

*/













// New Topic :
// Nested for of Loop:

let heroes = [ ["ironman", "spiderman", "thor"], ["superman", "wonderwomen", "flash"] ]


for (list of heroes) {
    // console.log(list);   // list of [both arrays] can print and we want to Teraverse on that [list]

    for (hero of list) {
        console.log(hero);
    }
}

/* Output:
 ironman
 spiderman
 thor
 superman
 wonderwomen
 flash
*/