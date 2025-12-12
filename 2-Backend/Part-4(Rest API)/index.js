
const exp = require("constants");
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

// we require method-override package:
const methodOverride = require("method-override");

// for useingmethod-override package:
app.use(methodOverride("_method"));

// we require our UUID package:
const { v4: uuidv4 } = require('uuid');


// for understand express our frontend data for API request:
app.use(express.urlencoded({ extended: true }));


// for views folder:
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// for public folder:
app.use(express.static(path.join(__dirname, "public")));



// craete array for our post data can store:
let posts = [
    {
        id: uuidv4(),
        username: "Nikhill",
        content: "I love coding",
    },
    {
        id: uuidv4(),
        username: "apnacollege",
        content: "hardwork is important",
    },
    {
        id: uuidv4(),
        username: "Raj",
        content: "I am in BCA",
    },
];

// we create our API for all post: 
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// we create our API for form:
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

// we send POST request and it can create a new post:
app.post("/posts", (req, res) => {
    let { username, content } = req.body;

    // we create new id:
    let id = uuidv4();

    posts.push({ id, username, content });

    // here we want to display all post:
    res.redirect("/posts");
});





// we create a New path for:
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    // console.log(id); we print our id:

    // after getting id we find post with that id and we find post in posts array depending upon its id -> for that we use Find Function of arrays:
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });

    res.send("request working");
});








// we create new Route for expecting PATCH request:
app.patch("/posts/:id", (req, res) => {

    // we want id here:
    let { id } = req.params;
    let newContent = req.body.content;

    // we find out that post which we want to Update:
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);

    res.redirect("/posts");
});






// For Edit Route:
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;

    // here we find individual post which we want to Edit:
    posts = posts.filter((p) => parseInt(id) !== p.id);

    res.render("edit.ejs" );
});







// For Delete Route:
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;

    // here we find individual post which we want to delete:
     posts = posts.filter((p) => id !== p.id);  
    res.redirect("/posts");
});



app.listen(port, () => {
    console.log("listening to port : 8080");
});