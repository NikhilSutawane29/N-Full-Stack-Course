
import {v2 as cloudinary} from "cloudinary";
import fs from "fs";


export const uploadOnCloudinary = async (filePath) => {
    try {
        // Log for debugging
        console.log("Cloudinary config check:", {
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME ? "✓" : "✗",
            api_key: process.env.CLOUDINARY_API_KEY ? "✓" : "✗",
            api_secret: process.env.CLOUDINARY_API_SECRET ? "✓" : "✗"
        });
        
        // Configure Cloudinary
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        
        if(!filePath) {
            console.error("No file path provided to uploadOnCloudinary");
            return null;
        }
        
        console.log(`Attempting to upload file: ${filePath}`);
        
        // Check if the file exists before trying to upload
        if (!fs.existsSync(filePath)) {
            console.error(`File not found: ${filePath}`);
            return null;
        }
        
        // Upload to cloudinary with folder path
        const uploadResult = await cloudinary.uploader.upload(filePath, {
            folder: "wanderlust",
            resource_type: "auto"
        });
        
        console.log("Upload successful:", uploadResult.secure_url);
        
        // Safely delete the file if it exists
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log(`Deleted temporary file: ${filePath}`);
            }
        } catch (deleteErr) {
            console.error(`Failed to delete file: ${deleteErr.message}`);
            // Continue even if deletion fails
        }
        
        return uploadResult.secure_url;

    } catch (err) {
        console.error("Cloudinary error:", err.message);
        
        // Safely delete the file if it exists
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        } catch (deleteErr) {
            console.error(`Failed to delete file after error: ${deleteErr.message}`);
        }
        
        return null; // Return null instead of throwing to handle the error gracefully
    }
}