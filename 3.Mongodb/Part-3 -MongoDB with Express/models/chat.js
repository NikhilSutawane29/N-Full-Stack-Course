// (1) Require mongoose:
const mongoose = require("mongoose");

// (2) Define the Chat schema:
const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true,
    },
    to: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        maxLength: 50,
    },  
    created_at: {
        type: Date,
        required: true,
        default: new Date(), // Default to current timestamp
    },
    updated_at: {
        type: Date,
        required: true,
        default: new Date(), // Default to current timestamp
    }
});

// (3) Create a model from the schema:
const Chat = mongoose.model("Chat", chatSchema); 

// (4) Export the model:
module.exports = Chat;
