
// We Create Amazon DataBase and inside this we take Books Collection - so we create this file books.js and inside this we write the code for inserting multiple documents at once inside the collection.

// (1) For using mongoose with Node.js:
const mongoose = require('mongoose');


// (2) Connecting to the database:
main()
.then( () => {
    console.log("Connection suucessful");
})
.catch( (err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}






// (3) Creating a schema:
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxLength: 20,  // Maximum length of the title should be 20.
        minLength: 5,  // Minimum length of the title should be 5.
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        //min: 1, // Minimum value of price should be 1.

        min: [1, "Price should not be less than 1"], // If we want to provide our own message instaed of error message then we can provide it like this.

        max: 1000, // Maximum value of price should be 1000.
    },
    discount: {
        type: Number,
        default: 0, // Default value: means if we don't provide the value of discount then it will take by default 0.
    },

    category: {
        type: String,
        enum: ["fiction", "non-fiction", "comedy", "thriller"], // enum: means the category should be one of these four values.
    },

    genre: [String], // genre: means it is an array of strings.

});

// (4) Creating a model:
const Book = mongoose.model("Book", bookSchema);










// (5) Inserting multiple documents at once:
let book1 = new Book({
    title: "Mathematics XII",
    author: "RD Sharma",
    price: 500,
    category: "fiction",
    discount: 50,
    genre: ["comics", "thriller"],
});


// we save the document in the collection
book1
    .save()
    .then( (res) => {
        console.log(res);
    })
    .catch( (err) => {
        console.log(err);
    });



// Creating another document or book:
let book2 = new Book({

    title: "Physics XII",
    author: "HC Verma",
    price: 600
});

book2
    .save()
    .then( (res) => {
        console.log(res);
    })
    .catch( (err) => {
        console.log(err);
    });




// Creating another document or book:
let book3 = new Book({

    title: "Gone Gril",
    price: 300
});













// New Topic:
// Schema Validation with UPDATE operation:
// We use this update operation to update the document in the collection.
Book.findByIdAndUpdate("67e4200f1e19177bb2320c7a", {price: -500}, {new: true, runValidators: true}

    // {new: true} means it will return the updated document.
    // {runValidators: true} means we want apply the rules of schema validation on the updated document.
)
.then( (result) => {
    console.log(result);
})
.catch( (err) => {

    console.log(err.errors.price.properties.message); // means if the price is less than 1 then it will show the message which we have provided in the schema.

});