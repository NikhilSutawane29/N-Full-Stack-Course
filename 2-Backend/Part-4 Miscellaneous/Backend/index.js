
const express = require("express");
const app = express();
const port = 8080;

// for understanding express what data we can send in POST request:
app.use(express.urlencoded({ extended: true }));
// express can understand JSON data we do :
app.use(express.json());

// For excepting GET request:
app.get("/register", (req, res) => {

    // we know that our GET request data comes in (req.query) form:
    let {user, password} = req.query;
    res.send(`Standard GET response. Welcome ${user}`);
});

// For excepting POST request:
app.post("/register", (req, res) => {
    let {user, password} = req.body;
    res.send(`Standard POST response Welcome ${user}`);
});

// start our server:
app.listen(port, () => {
    console.log(`listening on port ${port}`);
})