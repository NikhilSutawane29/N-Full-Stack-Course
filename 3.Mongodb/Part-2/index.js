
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
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}





// (3) We create User Schema:
const userSchema = new mongoose.Schema({
    name: String,
    emil: String,
    age: Number
});






// (5) We create another collection named Employee - Just for example:
// const Employee = new mongoose.model("Employee", userSchema);

// (4) We create a new collection named User:
const User = new mongoose.model("User", userSchema);



// (6) Creating a Object for User Model and this is instance of User - this is a document:
const user1 = new User({ 
    name: "Adam",
    email: "adam@gmail.com",
    age: 48
});




// (7) Saving the document in the MongoDB database and this save() method is a Asynchronous method which returns a promise - so we use .then() and .catch() method:
user1.save().then( () => {
    console.log("Document inserted successfully");
}).catch( (err) => {
    console.log(err);
});







/*

// (9) Creating a Object for User Model and this is instance of User - this is a document:
const user2 = new User({ 
    name: "Eve",
    email: "eve@yahoo.in",
    age: 64
});

// (9) Saving the document in the MongoDB database and this save() method is a Asynchronous method which returns a promise - so we use .then() and .catch() method:
user2.save().then( (res) => {
    console.log(res);
}).catch( (err) => {
    console.log(err);
});
  
*/








/*
// (10) Inserting Multiple Documents at once inside the collection:
User.insertMany([
    { name: "John", email: "john@gmail.com", age: 34 },
    { name: "Smith", email: "smith@gmail.com", age: 45 },
    { name: "Alex", email: "alex@gmail.com", age: 23 }
]).then( (res) => {
    console.log(res);
}).catch( (err) => {
    console.log(err);
});
*/













// (11) FIND Operation:

//  Model.find() :
// -  We can use model.find() method to find all the documents inside the collection - this can return Query object(which is not a promise) - so we can use .then() and .catch() method to get the result:



// Ex: Finding all the documents inside the collection:
User.find()
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});



// Ex - Let's Suppose we want to find the documents based on some condition - where age is greater than 47:
User.find({ age: { $gt: 47 } })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});




// Ex - Our result print in array form - but we don't want array form - we want to print in object form:
User.find({ age: { $gt: 49 } })
    .then( (res) => {
    console.log(res[0].name);
})
    .catch( (err) => {
    console.log(err);
});







// findOne() method:
// - It can returns a Single document which matches the condition:

// Ex - we want single user's document and for that we use findOne() method - Inside this pass Id of that user as a condition:
User.findOne({ _id: "67dfa5631a565a204522cfe9" })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});




// finById() method:
// - It can returns a Single document which matches the condition:

// Ex - we want single user's document and for that we use findById() method - Inside this pass Id as a parameter:

User.findById("67dfa5631a565a204522cfe9")
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});












// Update Operation:
// UpdateOne() method:
// - It can update only one document which matches the condition:

// Ex - we want to update the document where name is Adam and we want to update the email of that user:
User.updateOne({ name: "Adam" }, { $set: { email: "adam@gmail.com" } })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});





// UpdateMany() method:
// - It can update all the documents which matches the condition:

// Ex - we want to update the document where name is Adam and we want to update the email of that user:
User.updateMany({ name: "Adam" }, { $set: { email: "adam@gmail.com" } })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});













// findOneAndUpdate() method:
// - It can update only one document which matches the condition and also returns the updated document:

// Ex - we want to update the document where whose name matches with Bruce and his ageis 35:

User.findOneAndUpdate({ name: "Bruce", age: 35 })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});
 



// If we want to get the updated document then we can pass one more parameter as { new: true }: - after that it returns the modified document rather than the original document:
User.findOneAndUpdate({ name: "Bruce", age: 42 }, {new: true})
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});











// DELETE:
// deleteOne() method: - It can delete only one document which matches the condition and also returns the deleted document:
User.deleteOne({ name: "Bruce" })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});



// deleteMany() method: - It can delete Multiple documents which matches the condition and also returns the deleted document:
User.deleteMany({ age: 48 })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});






// But i want to see What documents are deleted - then we can use find() method:
// findByIdAndDelete() method: - It can delete only one document which matches the condition and also returns the deleted document:
User.findByIdAndDelete("67dfa5631a565a204522cfe9")
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});




// findOneAndDelete() method: - It can delete only one document which matches the condition and also returns the deleted document:
User.findOneAndDelete({ name: "Bruce" })
    .then( (res) => {
    console.log(res);
})
    .catch( (err) => {
    console.log(err);
});

