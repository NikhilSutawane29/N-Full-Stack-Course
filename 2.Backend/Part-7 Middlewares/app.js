
// (1) we require the express module
const express = require("express");

// (2) we create an instance of express
const app = express();





/*

// (4) Sample Middleware function
app.use((req, res, next) => {
  console.log("Hi, I am a 1st middleware function");
  // res.send("middleware finished");  - this will stop the request from going to the next middleware or route handler

  // (4) we call the next middleware function
  next();  // or return next(); - both are same
});


// (6) we define another middleware function
app.use((req, res, next) => {
  console.log("Hi, I am a 2nd middleware function");
  // res.send("middleware finished");  - this will stop the request from going to the next middleware or route handler

  // (6) we call the next middleware function
  next();
});

*/








/*
//(7) Utility Middleware function:
app.use((req, res, next) => {

  req.time = new Date().toString(); // (8) we add a new property to the request object
  console.log(req.method, req.hostname, req.path, req.time); // (9) we log the request method, host name, path and time to the console

  next(); // (10) we call the next middleware function
});
*/





// (8) we define a specific path for middleware function
app.use("/random", (req, res, next) => {
  console.log("I am only for random path");
  next();
});




// (10) (2) we create a Middleware for an api that checks if the access token was passed in the query string or not.
app.use("/api", (req, res, next) => { 

  // we find the access token in the query string
  let { token } = req.query; // we destructure the token from the query string

  // we check if the token is not present in the query string
  if(token === "giveaccess") {
    next(); // if the token is present, we call the next middleware function
  }
  res.send("Access Denied!"); // if the token is not present, we send an access denied message

});


// (1)
app.get("/api", (req, res) => {
  res.send("data");
});
// in browser we write /api and we get the data, but we don't want to give the data to everyone, we want to check if the access token was passed in the query string or not.




// (5) we define a route for the root URL
app.get("/", (req, res) => {
  //  we send a response to the client
  res.send("Hi, I am root.");
});


// (5) (1) we define a route :
app.get("/random", (req, res) => {
  res.send("this is a random page");
});
 






// (9) 404 error handling middleware function
app.use((req, res, next) => {
  res.status(404).send("Page not found!");
});














// (3) we start the server on port 8080
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});



