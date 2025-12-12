
import express from "express";  // import express
import dotenv from "dotenv"; // import dotenv to manage environment variables
dotenv.config(); // configure dotenv to load variables from .env file
import connectDB from "./config/db.js"; // import the function to connect to MongoDB
import authRouter from "./routes/auth.route.js"; // import the auth router
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.route.js"; // import the user router
import listingRouter from "./routes/listing.route.js";
import bookingRouter from "./routes/booking.route.js";

let port = process.env.PORT || 3000; // get the port from environment variables or use 3000 as default

let app = express();  // create an express app

// middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// middleware to parse cookies
app.use(cookieParser());

// Serve static files from the public directory
app.use('/public', express.static('public'));

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173", // this should match your frontend port
    credentials: true, // allow cookies to be sent with requests
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // explicitly allow methods
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'], // explicitly allow headers
    exposedHeaders: ['set-cookie'] // allow frontend to access cookies
}))

// middleware
app.use("/api/auth", authRouter); // use the auth router for authentication routes
app.use("/api/user", userRouter); // use the user router for user routes
    
// listing routes   
app.use("/api/listing", listingRouter);

// booking routes
app.use("/api/booking", bookingRouter);

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Server is running" });
});

// Debug endpoint for testing listing API
app.get("/api/debug/listing/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const Listing = (await import("./models/listing.model.js")).default;
        const listing = await Listing.findById(id);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }
        return res.status(200).json({ 
            success: true, 
            listing,
            message: "This is a debug endpoint for testing"
        });
    } catch (err) {
        return res.status(500).json({ message: `Debug API error: ${err.message}` });
    }
});

// here we start the server
app.listen(port, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${port}`);
});




