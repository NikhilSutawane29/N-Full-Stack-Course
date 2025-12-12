
// EX:1 - we require express and it return any (value) which we store inside in a (variable):
const express = require("express");

//This app is our Object app is - (Variable) and express() is - (value):
const app = express();

// we print those Object:
console.dir(app);



// we use (listen)method which can listen for (incoming API request) and it contain 2 arguments:

const PORT = 8080;

app.listen(PORT, () => {
    console.log(`app is listening on port ${PORT}`);
});



/*

// Here we send request on browser:
app.use((req, res) => {
    //console.log(req);   our request object can print in Terminal
    console.log("request received");

    
    // we send here Response:
    res.send("This is a basic response");
    


    
    // we send here response in Object format:
    res.send{
        name: "apple",
        color: "red",
    }
   


    
    // we send here response in HTML format:
    let code = "<h1>Fruits</h1> <ul><li>apple</li><li>orange</li></ul>"
    res.send(code);
  
});


 */















// New Topic: Routing
// here we use Different (app method) for sending different (Response) on different (paths) and our defalut path is slash(/):

app.get("/", (req, res) => {
    res.send("you contacted root path");
});


// different response for different path: 
app.get("/apple", (req, res) => {
    res.send("you contacted apple path");
});


// different response for different path: 
app.get("/orange", (req, res) => {
    res.send("you contacted orange path");
});






// if any user can send request on any different path or Route which does not exists, in that case send our standard or custom Response:

// if we do Star(*) in path -> (*)star means all paths -> means user's request can match our previously created paths, So that's Okay -> But user can send any other request which matches any different path, in that case created our own response. 

// by doing This no any error comes:

app.get("*", (req, res) => {
    res.send("this path does not exists");
});









// New method we use of (app) -> which is app.post() :
app.post("/", (req, res) => {
    res.send("you sent a post request");
});




















// New topic: Path Parameters:
// it can take variable with our path:

/*  Ex:1
app.get("/:username/:id", (req, res) => {
    // path(/): Variable(username)

    console.log(req.params);
    res.send("hello, i am root");
});

*/



// Ex:2 we can store those parameters in variable:
app.get("/:username/:id", (req, res) => {
    // path(/): Variable(username)

    let { username, id} = req.params;
    res.send(`Welcome to the page of @${username}`);
});




















// New Topic: Query String

/* Ex:1
app.get("/search", (req, res) => {
    console.log(req.query);
    res.send("no result");
}); 

*/

 
 
    

// Ex:2  
app.get("/search", (req, res) => {
    let { q } = req.query;

    // query doesnt exist:
    if(!q) {
        res.send("<h1>nothing searched</h1>")
    }

    res.send(`<h1>search results for query: ${q}</h1>`);
});