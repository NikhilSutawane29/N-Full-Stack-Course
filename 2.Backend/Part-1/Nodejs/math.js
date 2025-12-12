

// Module.exports: requiring files

// Ex:1
/*
const sum = (a, b) => a + b;
const mul = (a, b) => a * b;
const g = 9.8;
const PI = 3.14;
*/




/*
// Ex:2
// Here we want  to create a code in previous file (script.js) and inside this code we use this sum, mul multiple times but we don't create its function once again inside this file(script.js)because we already created this sum, mul function in (math.js) file.//

const sum = (a, b) => a + b;
const mul = (a, b) => a * b;
const g = 9.8;
const PI = 3.14;

module.exports = 123; 
// here means (math.js) file can send same inforamtion to anothers files and here its info is 123
*/






/*
// Ex:3
const sum = (a, b) => a + b;
const mul = (a, b) => a * b;
const g = 9.8;
const PI = 3.14;

let obj = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI
};

module.exports = obj;
*/


// Or


/*
// Ex:4
const sum = (a, b) => a + b;
const mul = (a, b) => a * b;
const g = 9.8;
const PI = 3.14;

module.exports = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI
};
*/


// Or


/*
// Ex:5
module.exports.sum = (a, b) => a + b;
module.exports.mul = (a, b) => a * b;
module.exports.g = 9.8;
module.exports.PI = 3.14;
*/


// Or


/*
// If we wnat to Export only:
// Ex:6
exports.sum = (a, b) => a + b;
exports.mul = (a, b) => a * b;
exports.g = 9.8;
exports.PI = 3.14;
*/

















// New Topic : Require v/s Import
// In our Whole Project we can can use One of them require or import:

// We use Import, but firstly we do export:
// Ex:1
export const sum = (a, b) => a + b;
export const mul = (a, b) => a * b;
export const g = 9.8;
export const PI = 3.14;

















// Module.exports: requiring folders(directories)
// Ex:1
