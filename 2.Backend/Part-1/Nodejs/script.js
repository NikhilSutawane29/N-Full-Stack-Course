// ॐ श्री गुरुदेव दत्त

// Ex:1
/*
let n = 5;

for (let i = 0; i < n; i++) {
    console.log("hello", i);
}

console.log("Bye");
*/



// Process in Node:
// Ex:1
// console.log(process.argv);


/*
// Ex:2
let args = process.argv;

// here we want to skip first two lines, so we start i from i = 2;
for (let i = 2; i < args.length; i++) {
    console.log("hello to", args[i]);
}  
*/







// Module.exports - requiring files:

/*
// Ex:1
//  In previously created file(script.js) we want to use another's files functions and them properties -> in that case we use (Module.exports).
// Here we use (math.js) file's Exported value in (script.js) file we use (require) Keyword.

const someValue = require("./math");
// here (./) means we access same Folders(directory's) file which is our (Backend-1 Folder)

console.log(someValue);
*/





/*
// Ex:2
const math = require("./math");

// console.log(math);
console.log(math.sum(2, 2));
console.log(math.PI);
*/










/*
// New Topic : 
// Module.exports - requiring folders(directories)

// Ex:1 - here (script.js) file can want's to use the whole (Fruits Folders) information, so we create index.js file for that particular  folder which i wnat to export all files information:

// here we require whole (Fruits Directory(Folders)):

const info = require("./Fruits");

console.log(info);
console.log(info[0]);
console.log(info[0].name);
*/












// New Topic : Require v/s Import
// In our Whole Project we can can use One of them require or import:

// We use Import:
// Ex:1 - we want to use math.js file's code in this script.js file (We use Import) here:
import {sum, PI} from "./math.js"; 

// here we install (npm install random-words) package and we import here:
import { generate } from "random-words";

// console.log(sum(1, 2));

// we use that random-words package:
console.log(generate());
