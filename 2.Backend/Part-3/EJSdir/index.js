
// we Require EXpress:
const express = require("express");
const app = express();

// we require path.join():
const path = require("path");

// we use static files:
app.use(express.static("public"));





const port = 8080;

app.listen(port, () => {
    console.log(`listening on port ${port}`);
});






// we Use EJS - using this app.set("view engine", "ejs");
app.set("view engine", "ejs");


// If we can start our server outside the folder means from our Parent Folder, in that case express cannot find views Folder from outside the EJSdir - If we want to change this we do means i say to express that [views Folder] can already available in EJSdir Folder we can do:- 
app.set("views", path.join(__dirname, "/views"));    // Here we set Constant path. 


// same way we use for public folder when run server from outside
app.use(express.static(path.join(__dirname, "/public/css")));
app.use(express.static(path.join(__dirname, "/public/js")));





// we set our Server Or we create a Route. And send or render [home.ejs] file.
app.get("/", (req, res) => {
    res.render("home.ejs");
});

// we create another Route.
app.get("/hello", (req, res) => {
    res.send("hello");
});

















// New Topic: Passing to data in EJS

// Ex:1 - we create a Route to roll dice and we print number from 1 to 6.
app.get("/rolldice", (req, res) => {

    // we assume rolldice data comes from Database and we store that in a [diceVal] variable:
    let diceVal = Math.floor(Math.random() * 6) + 1;


    // we pass [diceVal] variable as a [second argument] in res.render in the form of Object, and those Object's key we directly use in [rolldice.ejs] file.
    /*[1]
    res.render("rolldice.ejs", { num: diceVal });
    */
    // Or we can also give same name to key:value pair.
    
    /* [2]
    res.render("rolldice.ejs", { diceVal: diceVal });
    */

    // [3] Or we can also pass single name.
    // 
    res.render("rolldice.ejs", { diceVal });
});















// New Topic:
// Activity: Instagram EJS

/*
// Ex: 1 we create Route:
app.get("/ig/:username", (req, res) => {
    
    const followers = ["adam", "bob", "steve", "raj"];

    let { username } = req.params;
    res.render("instagram.ejs", { username, followers });
});
*/




// Ex: 2
// Here we can get the Data from the [data.json] file, which here we assume we get from Database.
// Firstly we require those [data.json] file or data and store into [instaData] variable.

app.get("/ig/:username", (req, res) => {

    // we want only username's Data, so we store that username.
    let { username } = req.params;

    const instaData = require("./data.json");
    console.log(instaData);

    // we want username's data.
    const data = instaData[username];
    


    // If user can can type another username like:- nikhill,rohit,virat - in this case Error comes - so for Not showing Error we do:
    if(data) {
        res.render("instagramData.ejs", { data });
    } else {
        res.render("error.ejs");
    }
    
});







