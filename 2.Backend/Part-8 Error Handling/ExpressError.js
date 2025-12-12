
class ExpressError extends Error {
    constructor(status, message) {
        super(message); // Call the parent constructor (Error)
        
        this.status = status; // Set the status property
        this.message = message; // Set the message property
    }
}

module.exports = ExpressError; // Export the class for use in other files