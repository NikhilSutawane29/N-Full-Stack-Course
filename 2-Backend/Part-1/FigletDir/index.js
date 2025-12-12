
// we access (figlet) inside this file: here we cannot write (./) because here we can use our (packages).
const figlet = require("figlet");

figlet("Nikhil", function (err, data) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
  });