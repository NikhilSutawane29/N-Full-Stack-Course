/* Ex:1

  let n = 5;

  for (let i = 0; i < n; i++) {
    console.log("Hello, ", i);
  }
*/



/* Ex:2

let args = process.argv;

for(let i = 2; i < args.length; i++) {
    console.log("hello to", args[i]);
}

*/












// New Topic: Module.exports(require files):


/* Ex:3 it can use value of (math.js)file
const someValue = require("./math");

console.log(someValue);

*/




/* Ex:4 - here we can import our mathamatical functions.

const math = require("./math");

console.log(math);

*/





/* Ex:5 we can also perform Calculations.

const math = require("./math");

console.log(math.sum(2, 3));
console.log(math.PI);

*/























// New Topic: Module.exports(require Directories(Folders)):
  
// Ex:1 - here we can require Whole Fruits directory(folder) or all info we want:

 const info = require("./Fruits");

 console.log(info);

// we can also print inforamtions data
 console.log(info[0].name);
// info[0] - { name: "apple" color: "red"}
// .name - apple


















// New Topic: if we want to use our figlet-package Globally :
const figlet = require("figlet");

figlet("Nikhil", function (err, data) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
  });


















// New Topic: we can use (Import) instead of (require) 
import { sum, PI } from "./math.js";

// we import here new package:
import { generate } from "random-words";

// we import and print package:
console.log(generate());

// console.log(sum(1, 2));