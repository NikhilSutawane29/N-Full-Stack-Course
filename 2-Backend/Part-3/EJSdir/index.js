
const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

// For serving any static files we must always create (public) named folder:
app.use(express.static(path.join(__dirname, "/public/Js")));
// for css folder:
app.use(express.static(path.join(__dirname, "/public/css")));

// For using Templates we must have (views) named folder:
app.set("view engine", "ejs");

// we set our path for direct search:
app.set("views", path.join(__dirname, "/views"));

// In this Express can find (views folder) and inside this they find (home.ejs) file.
app.get("/", (req, res) => {
  res.render("home.ejs");
});


// create another Route
app.get("/hello", (req, res) => {
  res.send("hello");
});


// create another Route for rolldice.ejs file
app.get("/rolldice", (req, res) => {
  let diceVal = Math.floor(Math.random() * 6) + 1;
  res.render("rolldice.ejs", { num: diceVal });
});


/*
// create another Route for another Topic:
app.get("/ig/:username", (req, res) => {
  // we create followers list:
  const followers = ["adam", "virat", "rohit", "zampa", "Nikhill"];

  let { username } = req.params;
  res.render("instagram.ejs", { username, followers });
});
*/


// create new Route for new topic:
app.get("/ig/:username", (req, res) => {
  let { username } = req.params;
  const instaData = require("./data.json");
  const data = instaData[username];

  // we check we have valid data or not:
  if (data) {
    res.render("instagram.ejs", { data });
  } else {
    res.render("error.ejs");
  }

});






app.listen(port, () => {
  console.log(`listening on port ${port}`);
});