// Here we can import our exported files information:
const apple = require("./apple");
const banana = require("./banana");
const orange = require("./orange");

let fruits = [apple, banana, orange];

module.exports = fruits;



// Output:
// [
//   { name: 'apple', color: 'red' },
//   { name: 'banana', color: 'yellow' },
//   { name: 'orange', color: 'orange' }
// ]