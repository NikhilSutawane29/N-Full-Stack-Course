
// we create this File(index.js) because script.js file can want's to use the Fruits Folders information, so we create index.js file for that particular folder(Fruits) which i wnat to export all files information:


// This (index.js) file can require all files data and can combine and then it can (exports).


// Ex:1
const apple = require("./apple");
const banana = require("./banana");
const orange = require("./orange");

let fruits = [apple, banana, orange];

module.exports = fruits;