// (1) require express:
const express = require("express");
const app = express();

// *(New Topic) (1) we require chat.js file from models folder:
const Chat = require("./models/chat.js");

// (5) require Path:
const path = require("path");

// *(New Topic) (2)Index Route: we attach style.css file:
app.use(express.static(path.join(__dirname, "public")));

// New Topic: Create Route:
// (2) here we parse all data which come from req.body:
app.use(express.urlencoded({ extended: true }));

// New Topic: Update Route:
// we require method-override:
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// (6) here we can set the views and view engine:
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// (1) we require express:
const ExpressError = require("./ExpressError.js")











// (4) we first require mongoose and then connect to the database:
const mongoose = require("mongoose");

main()
    .then(() => {
        console.log("MongoDB is connected");
    })
    .catch((err) => console.log("MongoDB connection error:", err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
}

// (2) Set server port:
app.listen(8080, () => {
    console.log("Server is running on port 8080");
});

// (3) We create a Route:
app.get("/", (req, res) => {
    res.send("Root is working");
});




// *(New Topic) (2) we insert data in the chat collection:
async function insertChat() {
    try {
        let chat = new Chat({
            from: "Ali",
            to: "Ahmed",
            message: "Send me the file",
            created_at: new Date(),
            updated_at: new Date() // New field to track updates.
        });
        let savedChat = await chat.save();
        console.log("Chat saved:", savedChat);
    } catch (err) {
        console.error("Error saving chat:", err);
    }
}
insertChat();














// Example of using wrapAsync function:
// wrapAsync Topic:
function asyncWrap(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch(next); // this is our callback function which we pass to the next middleware
    };
}






// New
// (1) we create a new route: Show Route:
app.get("/chats/:id", asyncWrap(async (req, res, next) => {
        let { id } = req.params;
        let chat = await Chat.findById(id);
    
        if (!chat) {
            next(new ExpressError(404, "Chat not found")); // we throw an error here
        }
        res.render("edit.ejs", { chat });
    }));













// New Topic: Index Route:
// (1) Display all chats:
app.get("/chats", asyncWrap(async (req, res) => {

        // we want all data from the chat collection, so we use find() method and we store it in chats variable:
        let chats = await Chat.find();
        console.log(chats);
        res.render("index.ejs", { chats });
    
}));





// New Topic: New Route:
// (1) Route to render the form for creating a new chat:
app.get("/chats/new", (req, res) => {

    throw new ExpressError(404, "Page not found"); // we throw an error here
    res.render("new.ejs");
});





// New Topic: Create Route:
// (1)
app.post("/chats", asyncWrap(async (req, res) => {
    
        // (1) First we access the data from the form:
        let { from, to, message } = req.body;

        // (3) Then we create a new chat object:
        let newChat = new Chat({
            from,
            to,
            message,
            created_at: new Date(),
            updated_at: new Date()   // setting the updated_at field initially to created_at value.
        });

        // (4) Then we save the new chat object:
        let savedChat = await newChat.save();
        console.log("New chat saved:", savedChat);
        res.redirect("/chats");
   
}));





// New Topic: Edit Route 
// (1) First we create a route for edit:
app.get("/chats/:id/edit", asyncWrap(async (req, res) => {
    
        // (2) First we access the id from the URL:
        let { id } = req.params;

        // (3) Then we find the chat by id:
        let chat = await Chat.findById(id);

        res.render("edit.ejs", { chat });
    }));









// New Topic: Update Route:
// (1) First we create a route for update:
app.put("/chats/:id", async (req, res) => {
    try {
        // (2) First we access the id from the URL:
        let { id } = req.params;

        // (3) we can access the message from the form data which come from req.body:
        let { message: newMsg } = req.body;

        // (4) Then we find the chat by id and update it:
        let updatedChat = await Chat.findByIdAndUpdate(
            id,
            { message: newMsg, updated_at: new Date() },
            { runValidators: true, new: true }
        );

        console.log("Chat updated:", updatedChat);

        if (!updatedChat) {
            return res.status(404).send("Chat not found");
        }

        res.redirect("/chats");
    } catch (err) {
        console.error("Error updating chat:", err);
        res.status(500).send("Internal Server Error");
    }
});








// New Topic: Delete Route:
// (1) First we create a route for delete:
app.delete("/chats/:id", async (req, res) => {

    try {
        // (2) First we access the id from the URL:
        let { id } = req.params;

        // (3) Then we find the chat by id and delete it and store it in deletedChat variable:
        let deletedChat = await Chat.findByIdAndDelete(id);

        if (!deletedChat) {
            return res.status(404).send("Chat not found");

        }

        console.log("Chat deleted:", deletedChat);
        res.redirect("/chats");

    } catch (err) {
        console.error("Error deleting chat:", err.message);
        res.status(500).send("Internal Server Error");
    }
});











// last New Topic We create another Error handling middleware:

// (1) we create a function to handle validation errors:
const handleValidationErr = (err) => {
    
    console.log("This is a validation error");
    console.dir(err.message);

    return err;
};

app.use((req, res, next) => {

    console.log(err.name);

    if(err.name === "ValidationError") {
        err = handleValidationErr(err);
    }
    next(err);
});










// New Topic: Error Handling Middleware:
// We define a Error handler middleware:
app.use((err, req, res, next) => {   

    let { status = 500, message = "Something went wrong" } = err; // destructuring the error object

    res.status(status).send(message); // send the status and message to the client

});

// we throw an error in an Normal Route(New Route) which is Not Asynchronous:
























// New Topic: using wrapAsync:
// Note: we create a new function called wrapAsync which takes a function as an argument and returns a new function that calls the original function and catches any errors that occur during its execution. This allows us to handle errors in asynchronous functions without having to use try-catch blocks in every route handler.
// syntax:  
/*   
function wrapAsync(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch(next); // Call the original function and pass any errors to the next middleware
    };
}

*/



