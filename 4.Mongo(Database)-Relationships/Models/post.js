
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



// (2) we create a schema for the user model
const userSchema = new Schema({
    
    username: String,
    email: String,
});








// (3) we create a schema for the post model
const postSchema = new Schema({
    
    content: String,
    likes: Number,

    // which user created the post? - so we need to reference the user model and we store information about the user in the post model
    user: { 
        type: Schema.Types.ObjectId, 
        ref: 'User'
    },

});





// (2) we create a model for the user schema
const User = mongoose.model('User', userSchema);

// (3) we create a model for the post schema
const Post = mongoose.model('Post', postSchema);






/*
// (4) we create a function to add data to the database
const addData = async () => {

    // we create a new user

    // now for post2 - we already create a user1 which store in Database now we extract the user1 from the database and store in post2.
    let user = await User.findOne({username: "rahulkumar"});

    // we craete a new post
    let post2 = new Post({
        content: "Bye Bye :)",
        likes: 30,
    });  
    
    


    // we want to store user's information in post1.
    post2.user = user;


    // we save post in the database
    await post2.save();



};

addData();
*/






// (4) After adding all post and user data in the database we want t0 see the details of the post and user.
const getData = async () => {

    // we want to find all posts in the database
    let res = await Post.find({}).populate("user");

    // we want to see the details of the post and user
    console.log(res);
};
getData();
    









//
//  MongoDB Documentation: Must read this

/*
* 6 Rules of Thumb for MongoDB Schema Design:

6 Rules are as follows in easy language:
1. Embed data when you can, and reference it when you must. 

2. Use references to avoid duplication of data.

3. Arrays of subdocuments are great for one-to-many relationships, but be careful with many-to-many relationships.

4. Use a separate collection for large arrays of subdocuments.





 






*/