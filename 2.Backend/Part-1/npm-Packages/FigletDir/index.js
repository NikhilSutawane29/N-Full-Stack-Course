
// We create this (index.js) file because here we use (Figlet Packages):

/*
// Ex:1
// we use Figlet:-

// [1] we require Figlet by these - ("figlet") we cannot write("./figlet") because it is an Package we write only thes - ("figlet"):
const figlet = require("figlet");

// these code already available on (npm website):
figlet("Hello World!!", function (err, data) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
  });

*/








// Ex:2

const figlet = require("figlet");

figlet("Nikhill", function (err, data) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
  });