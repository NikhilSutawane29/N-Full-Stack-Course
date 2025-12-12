
// Ex:1
let months = ["january", "july", "march", "august"];
console.log(months.shift());
// remove january so output is : ["july", "march", "august"]

console.log(months.shift());
// remove july so output is : ["march", "august"]

console.log(months.unshift("june"));
// add june in starting : ["june", "march", "august"]

console.log(months.unshift("july"));
// add july in starting : ["july", "june", "march", "august"]


// Final Output is : ["july", "june", "march", "august"]

