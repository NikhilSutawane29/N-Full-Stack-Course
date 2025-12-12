const express = require("express");
const app = express();
const port = 8080;
// for using views and public folders in this file:
const path = require("path");

// we start server:
app.listen(port, () => {
    console.log("listening on port : 8080");
});


// for understand express our frontend data for API request:
app.use(express.urlencoded({ extended: true }));


// for using views folder:
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// for using public folder:
app.use(express.static(path.join(__dirname, "public")));

 

// we create a basic response:
app.get("/", (req, res) => {
    res.send("server working well bro");
});



// craete array for our post data can store:
let posts = [
    {
        username: "_Nikhill.5",
        caption: "I love Cricket",
    },
    {
        username: "_@Raj.2",
        caption: "I am a BCA Player",
    },
    {
        username: "_Harshh",
        caption: "I am in College",
    }
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});