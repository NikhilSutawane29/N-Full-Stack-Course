/* Ex:1
const sum = (a, b) => a+b;
const mul = (a, b) => a*b;
const g = 9.8;
const PI = 3.14;

module.exports = 123;
*/




/* Ex:2
const sum = (a, b) => a+b;
const mul = (a, b) => a*b;
const g = 9.8;
const PI = 3.14;

let obj = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI,
};

module.exports = obj;
*/










/* Ex:3 - we can also export throught this method:
const sum = (a, b) => a+b;
const mul = (a, b) => a*b;
const g = 9.8;
const PI = 3.14;

let obj = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI,
};

module.exports = obj;

*/










/* Ex:6 - we can also export throught this method -Inside this we create an Object(module.exports) and Functions(sum, mul) :
module.exports.sum = (a, b) => a+b;
module.exports.mul = (a, b) => a*b;
module.exports.g = 9.8;
module.exports.PI = 3.14;

*/








// Ex:7 - ShortForm of export - means we can only use  [exports] but it can shows error because 
exports.sum = (a, b) => a+b;
exports.fcmul = (a, b) => a*b;
exports.g = 9.8;
exports.PI = 3.14;







// Ex:8 
exports = 5; // it can shows an error because Js can consider (exports) is a variable.
















// New Topic: we can use (Import) instead of (require) 
export const sum = (a, b) => a+b;
export const fcmul = (a, b) => a*b;
export const g = 9.8;
export const PI = 3.14;