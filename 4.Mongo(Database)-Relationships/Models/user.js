

// (1) we import the mongoose library
const mongoose = require("mongoose");

// (2) we require the schema 
const { Schema } = mongoose;

main()
.then(() => console.log("connection successful"))
.catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}



// (2) we create a schema for the user - means user have multiple addresses
const userSchema = new Schema({
    username: String,
    addresses: [
        {
            _id: false, // to avoid creating a new id for each address
            location: String,
            city: String,
        },
    ],
});


// (3) we create a model for the user schema
const User = mongoose.model("User", userSchema);



// (4) for adding data in a user schema we create a function
const addUsers = async () => {
    let user1 = new User({
        username: "John Doe",
        addresses: [
        {
            location: "123 Main St",
            city: "New York",
        },
    ],
});

    user1.addresses.push({ location: "P32 WallStreet", city: "London" });

    let result = await user1.save();
    console.log(result);

};

addUsers();