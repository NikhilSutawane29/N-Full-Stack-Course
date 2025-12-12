
// Express:

// These index.js file can acts like a server:

const express = require("express");  // this express function returns some value.

// And this value we store in (app) named Variable.
const app = express();   // this app is Object 

// console.dir(app);   we print our app's Object




// Here in we use (listen) Method - which listen for incoming API request - (app.listen) 
// for that we firstly define port(like 8080, 3000 OR it is an endpoint which client talk with server):
let port = 8080;

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
})





// How we can Recieve Request:
// Here we use (use) Method - (app.use) - It can listen for any Request
// after that our call back can execute (req, res) 
/*

app.use((req, res) => {
    console.log("request received");  // this can print on our localhost:8080
});

*/










// How we can send Response:
// Here we use Two Objects (req, res)
/*

app.use((req, res) => {
    // console.log(req);
    console.log("request received");  // this can print on our localhost:8080

*/


    // sending response.
    // [1] sending Object response:
/*
    res.send({
        name: "apple",
        color: "red",
    });
*/

    // [2] sending HTML type Response:
/*
    let code = "<h1>Fruits</h1> <ul><li>apple</li><li>banana</li></ul>"
    res.send(code);

});

*/












// Routing:
// Here we use (Get) Method - app.get().
// It contain two arguments like -'/' and callback (what execute in this callback) like (req, res).

/*
app.get("/", (req, res) => {
    res.send("hello i am root");
})

app.get("/apple", (req, res) => {
    res.send("you contacted apple path");
})

app.get("/banana", (req, res) => {
    res.send("you contacted banana path");
})
*/






/*
// In case user send request on any other Route(path like /virat) - so we use our Custom or Standard Response - (*) - star(*) means all paths acquire.
app.get("*", (req, res) => {
    res.send("this path cannot exists");
})
*/







/*
// Here we use (Post) Method - app.post().
app.post("/", (req, res) => {
    res.send("you sent a post request to root"); 
});
*/










// Path Parameters:
app.get("/", (req, res) => {
    res.send("hello i am root");
})

app.get("/:username/:id", (req, res) => {
    // console.log(req.params);  this username and id which we define this is our variables which can store in (params).

    // we create a variable and we store our req.params.
    let { username, id } = req.params;

    // we print on Browser:
    let htmlStr = `<h1>welcome to the page of @${username}.</h1>`

    res.send(htmlStr);
});
















// For Handling Query Strings:
app.get("/search", (req, res) => {
    // console.log(req.query);  we print query

    // we extract values from (req.query) this .query parameter
    let { q } = req.query;

    // if query not exists:
    if(!q) {
        res.send("<h1>nothing searched</h1>");
    }

    res.send(`<h1>search results for query ${q}</h1>`);
})





