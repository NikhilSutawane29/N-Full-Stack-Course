
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

// we require uuid package - which is used to generate randomly unique id.
const { v4: uuidv4 } = require("uuid");

// we require method-override package - whcih is used to convert any reuqets(POST) into (whatever we want to change request)(PATCH).
const methodOverride = require("method-override");








// we use method-override package:
app.use(methodOverride("_method"));





// for understanding OOPs Concepts : we create this app.js file.
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});



// we create for views folder.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// we create for public folder.
app.use(express.static(path.join(__dirname, "public")));



// when we send data from POST's request form or any new data can come on server - so express cannot Parse it or understand it - So for Parsing that data we use this middleware.
app.use(express.urlencoded({ extended: true }));























/* Ex:1 We create our first API:

  - for that currently we don't have any database so we create a array of object.

*/

let posts = [
    {
        id: uuidv4(), // this is uuid function which can generate random unique id.
        username: "apnacollege",
        content: "I love teaching",
    },

    {
        id: uuidv4(),
        username: "nikhil29",
        content: "I love playing cricket",
    },

    {
        id: uuidv4(),
        username: "raj29",
        content: "Hard work is the key to success",
    }
]

// we create our API for getting all posts.

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});




















/* Ex:2 We create our second API:

 - Here POST request is used to send data to server.

 - we create a form in index.ejs file to send data to server.

 - Here form's work to get the new information from user and send it to server, after that we accept the POST request and add the new post to our posts array(database). 

 - To add a new post.

 - For that we create 2 routes:
    
        - 1st route Server the form - GET - /posts/new.

        - 2nd route add the new post - POST - /posts.

 - Here we create a file new.ejs in views folder - used to create a form to send data to server.

*/

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});


// we create app.post - which can accept the post 

app.post("/posts", (req, res) => {

    // Here we print our response in req.body - because in GET request information comes in the form of query(q=?) - But in POST request information comes in the form of request's Body. - that's why we can print [req.body].
    // console.log(req.body);


    // Here we can add this form's data in our post's array - For that we can take out username and content from req.body.
    let { username, content } = req.body;


    
    // we create newID - which came from uuid(this is uuid function which can generate random unique id).
    let id = uuidv4();


    // after that we create new post
    posts.push({ id, username, content });



    // We want to display all post - we use Redirect and it can send GET request by default.
    res.redirect("/posts");


    res.send("post request working");
})

















// Ex: 3(Implement : GET /posts/:id) - we create a new path.

app.get("/posts/:id", (req, res) => {
    
    // we retrive our ID:
    let { id } = req.params;

    // we find post from posts array depending upon this ID - For that we use (Find funtion).
    let post = posts.find((p) => p.id.toString === id.toString);

    // console.log(post);

    // After that those post we get , so we can resend that post back to user - for that we can render it, so we create a new file (show.ejs) - which can print single post detail.

    res.render("show.ejs", { post });

});


















/* Ex:4 Implement: PATCH /posts/:id.

- means to update a specific post, in our post their are three types of information which is id, username, content.

- Here we to update our content - means here we want to edit any posts.

- Means our PATCH Request comes on this Route(path) /posts/:id - to update specific post.

*/

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;

    // we store value of content parameter which is inside body in newContent.
    let newContent = req.body.content

    // we Update content here - for that we find post to update.
    let post = posts.find((p) => p.id.toString === id.toString);

    // we reset post's content to our newContent.
    post.content = newContent;

    console.log(post);

    // print id
    console.log(id);
    res.redirect("/posts");
})



/* For sending PATCH request we use here Hoppsctoch website.

 - inside this we select PATCH, in body - we select - application/x-www-form-urlencoded.
 
 - In this there are Parameters and Values - means in Parameter we write which we want to edit(here we edit content) and in value(we write new content).

 */





















/*  Ex:5 Create Form for Update: Edit Route

 - Serve the edit form     GET    /posts/:id/edit


*/

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id.toString === id.toString);

    // After that for editing the our post(let post) we render a form - So in views folder we create new ejs file - edit.ejs.
    res.render("edit.ejs", { post });

})

















// New Topic : Redirect

/* 
 - Redirect is used for connecting different pages.

 - // We want to display all post - we use Redirect and it can send GET request by default.
    res.redirect("/posts");

*/










// New Topic : Implement : GET /posts/:id
/*

- This is our Show Route.

- Here we can add specific ID with all post.

- And when we send our request on this [/posts/:id] path and our id can matches with any post, so those post data we can get.




*/
