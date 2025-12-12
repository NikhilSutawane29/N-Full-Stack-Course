import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import genToken from "../config/token.js";

// Sign Up Controller
export const signUp = async (req, res) => {
    try {
        console.log("================ SIGNUP REQUEST ================");
        console.log("Request body:", req.body);
        console.log("Request headers:", req.headers);
        
        let { name, email, password } = req.body; 
        
        // Validate inputs
        if (!name || !email || !password) {
            console.log("Missing required fields:", { 
                name: name ? "provided" : "missing", 
                email: email ? "provided" : "missing", 
                password: password ? "provided" : "missing" 
            });
            return res.status(400).json({ message: "All fields are required" });
        }
        
        // Check if user already exists
        let existUser = await User.findOne({ email });
        if (existUser) {
            console.log("User already exists with email:", email);
            return res.status(400).json({ message: "User already exists" });
        } 
        
        let hashedPassword = await bcrypt.hash(password, 10);
        console.log('Before User.create');
        let newUser = await User.create({ name, email, password: hashedPassword });
        console.log('After User.create:', newUser);
        let token = await genToken(newUser._id);
        res.cookie("token", token, {
            httpOnly: true,   // cookie is accessible only by the web server
            secure: process.env.NODE_ENV === "production", // cookie is sent only over HTTPS in production
            sameSite: "Lax", // changed from Strict to allow cross-site cookies
            maxAge: 7 * 24 * 60 * 60 * 1000 // cookie expires in 7 days
        }); 
        return res.status(201).json({ message: "User created successfully", user: newUser, token });
        
    } catch (err) { 
        console.error('Signup error:', err);
        console.error('Full error object:', err);
        res.status(500).json({ message: `Internal server error: ${err.message}` });
    } 
}



// Login Controller
export const login = async (req, res) => {
    try {
        console.log("================ LOGIN REQUEST ================");
        console.log("Login request body:", req.body);
        console.log("Login request headers:", req.headers);
        
        let { email, password } = req.body; 
        
        // Validate inputs
        if (!email || !password) {
            console.log("Missing login fields:", {
                email: email ? "provided" : "missing",
                password: password ? "provided" : "missing"
            });
            return res.status(400).json({ message: "Email and password are required" });
        }
        
        // Find user
        let user = await User.findOne({ email }).populate("listings", "title image1 image2 image3 description rent category city landmark");
        if (!user) {
            console.log("User not found with email:", email);
            return res.status(400).json({ message: "User does not exist" });
        } 
        
        // Check password
        let isMatch = await bcrypt.compare(password, user.password); 
        if (!isMatch) {
            console.log("Invalid password for user:", email);
            return res.status(400).json({ message: "Invalid credentials" });
        }

        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,   // cookie is accessible only by the web server
            secure: process.env.NODE_ENV === "production", // cookie is sent only over HTTPS in production
            sameSite: "Lax", // changed from Strict to allow cross-site cookies
            maxAge: 7 * 24 * 60 * 60 * 1000 // cookie expires in 7 days
        }); 
        return res.status(200).json({ message: "Login successful", user, token });
    } catch (err) {
        res.status(500).json({ message: `Internal server error: ${err.message}` });
    }
}



// Logout Controller
export const logout = async (req, res) => {
    try {
        // Clear the cookie with the same options that were used to set it
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Lax",
            // Setting path to / ensures the cookie is cleared from all paths
            path: "/"
        });
        
        console.log("User logged out successfully");
        return res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        console.error("Logout error:", err);
        return res.status(500).json({ message: `Internal server error: ${err.message}` });
    }
}