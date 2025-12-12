
// Trim() : remove white space from both ends

// Ex:1
let msg = "   Nikhil   ";
console.log(msg.trim());
// output: Nikhil spaces can remove by trim()



// Ex:2 : if user can give space while entering his password that's why we use trim:
let password = prompt("set your password");
let newPassword = password.trim();
console.log(newPassword);

