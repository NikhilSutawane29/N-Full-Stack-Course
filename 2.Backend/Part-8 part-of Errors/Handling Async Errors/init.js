// (1) we first require mongoose 
const mongoose = require("mongoose");

// (3) we require chat.js file from models folder:
const Chat = require("./models/chat");

// (2) then connect to the database:

main()
    .then(() => {
        console.log("MongoDB is connected");
    })
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

// (4) We create a Sample data:
let allChats = [
    {
        from: "Mishal",
        to: "Dubey",
        message: "send me the file",
        created_at: new Date(),
    },

    {
        from: "rohit",
        to: "Aditya",
        message: "give a bat",
        created_at: new Date(),
    },

    {
        from: "amit",
        to: "Rahul",
        message: "send me the notes",
        created_at: new Date(),
    },

    {
        from: "Raj",
        to: "Shubham",
        message: "give me ball",
        created_at: new Date(),
    },
]

// (5) Here we insert many data at once:

if (allChats.length > 0) {
    Chat.insertMany(allChats)
        .then((res) => {
            console.log("Inserted chats:", res);
        })
        .catch((err) => {
            console.error("Error inserting chats:", err.message);
        });
} else {
    console.log("No chats to insert.");
}