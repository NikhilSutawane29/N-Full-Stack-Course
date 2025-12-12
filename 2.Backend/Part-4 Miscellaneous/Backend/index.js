
const express = require("express");
const app = express();
const port = 8080;




// Express cannot understand this - req.body data, so we [parse] it, means we make this data into [readable format], we do this:-
app.use(express.urlencoded({ extended:true }));  // if data comes in [url] form.And we do [app.use] means it works for all GET,POST and any other.

// Express - here we want Express can also parse [JSON] Data:
app.use(express.json());





app.listen(port, () => {
    console.log(`listening to port ${port}`);
});

// For excepting GET request:
app.get("/register", (req, res) => {
    let { user, password } = req.query;
    res.send(`standard GET response. Welcome ${user}`);
});


// For excepting POST request:
app.post("/register", (req, res) => {
    let { user, password } = req.body;  // see at the top of code, means how Express can read our Data.
    res.send("standard POST response. Welcome ${user");
});

