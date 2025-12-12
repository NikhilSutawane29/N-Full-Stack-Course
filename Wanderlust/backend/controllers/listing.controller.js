
import { uploadOnCloudinary } from "../config/cloudinary.js";
import Listing from "../models/listing.model.js";
import User from "../models/user.model.js";


export const addListing = async (req, res) => {
    try {
        // Check if user is authenticated
        let host = req.userId;
        if (!host) {
            return res.status(401).json({message: "Authentication failed, no user ID found"});
        }

        // Check if all required fields are present
        let {title, description, rent, city, landmark, category} = req.body;
        if (!title || !description || !rent || !city || !landmark || !category) {
            return res.status(400).json({message: "All fields are required"});
        }

        // Check if files are present
        if (!req.files || !req.files.image1 || !req.files.image2 || !req.files.image3) {
            return res.status(400).json({message: "All images are required"});
        }

        console.log("Uploading images to Cloudinary...");
        console.log("File paths:", {
            image1: req.files.image1[0].path,
            image2: req.files.image2[0].path,
            image3: req.files.image3[0].path
        });
        
        // Upload images to Cloudinary
        let image1 = await uploadOnCloudinary(req.files.image1[0].path);
        let image2 = await uploadOnCloudinary(req.files.image2[0].path);
        let image3 = await uploadOnCloudinary(req.files.image3[0].path);

        if (!image1 || !image2 || !image3) {
            return res.status(500).json({message: "Failed to upload images to Cloudinary. Check server logs for details."});
        }

        console.log("Creating listing in database...");
        // Create listing in database
        let listing = await Listing.create({
            title, description, rent, city, landmark, category, image1, image2, image3, host
        });

        // Update user document with listing reference
        let user = await User.findByIdAndUpdate(host, { $push: { listings: listing._id } }, { new: true });
        if(!user) {
            return res.status(404).json({message: "User ID not found"});
        }
        
        console.log("Listing created successfully");
        return res.status(201).json(listing);

    } catch (err) {
        console.error("Error adding listing:", err);
        return res.status(500).json({ message: `AddListing error: ${err.message}` });
    }
}



// we create a controller to get all listings, which we can send to the frontend to display on the home page
export const getListing = async (req, res) => {
    try {
        let listing = await Listing.find().sort ({ createdAt: -1 })
        res.status(200).json(listing);
    } catch (err) {
        return res.status(500).json({ message: `GetListing: ${err.message}` });
    }
}


// controller to find listing by id
export const findListing = async (req, res) => {
    try {
        let { id } = req.params;
        
        console.log("Finding listing with ID:", id);
        
        if (!id) {
            console.log("No ID provided");
            return res.status(400).json({ message: "No listing ID provided" });
        }
        
        let listing = await Listing.findById(id);
        
        if (!listing) {
            console.log("Listing not found with ID:", id);
            return res.status(404).json({ message: "Listing not found" });
        }
        
        console.log("Listing found:", listing._id);
        return res.status(200).json(listing);
    } catch(err) {
        console.error("Error finding listing:", err);
        return res.status(500).json({ message: `FindListing: ${err.message}` });
    }
}



// controller to update a listing 
export const updateListing = async (req, res) => {
    try {
        // Check if user is authenticated
        let { id } = req.params;
        if (!id) {
            return res.status(401).json({message: "Authentication failed, no user ID found"});
        }

        // Check if all required fields are present
        let {title, description, rent, city, landmark, category} = req.body;
        if (!title || !description || !rent || !city || !landmark) {
            return res.status(400).json({message: "Title, description, rent, city, and landmark are required"});
        }

        // Get existing listing to preserve data that isn't being updated
        const existingListing = await Listing.findById(id);
        if (!existingListing) {
            return res.status(404).json({message: "Listing not found"});
        }

        console.log("Checking for image uploads...");
        
        // Initialize variables to store uploaded image URLs
        let image1 = existingListing.image1;
        let image2 = existingListing.image2;
        let image3 = existingListing.image3;
        
        // Only process images if files are provided
        if (req.files) {
            // Process image1 if provided
            if (req.files.image1) {
                console.log("Uploading image1");
                const uploadedImage1 = await uploadOnCloudinary(req.files.image1[0].path);
                if (uploadedImage1) image1 = uploadedImage1;
            }
            
            // Process image2 if provided
            if (req.files.image2) {
                console.log("Uploading image2");
                const uploadedImage2 = await uploadOnCloudinary(req.files.image2[0].path);
                if (uploadedImage2) image2 = uploadedImage2;
            }
            
            // Process image3 if provided
            if (req.files.image3) {
                console.log("Uploading image3");
                const uploadedImage3 = await uploadOnCloudinary(req.files.image3[0].path);
                if (uploadedImage3) image3 = uploadedImage3;
            }
        }

        console.log("Creating listing in database...");
        // Create listing in database
        let listing = await Listing.findByIdAndUpdate(id, {
            title, 
            description, 
            rent, 
            city, 
            landmark, 
            // Use existing category if none provided
            category: category || existingListing.category, 
            image1, 
            image2, 
            image3
        }, { new: true });
        
        return res.status(201).json(listing);

    } catch (err) {
        return res.status(500).json({ message: `UpdateListing error: ${err.message}` });
    }
}




export const deleteListing = async (req, res) => {
    try {
        let { id } = req.params;
        
        // First find the listing to get the host ID
        let listing = await Listing.findById(id);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }
        
        // Delete the listing
        await Listing.findByIdAndDelete(id);
        
        // Remove the listing from the user's listings array
        let user = await User.findByIdAndUpdate(listing.host, { 
            $pull: { listings: listing._id }
        }, { new: true });
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        return res.status(200).json({ message: "Listing deleted successfully" });
    } catch (err) {
        return res.status(500).json({ message: `DeleteListing error: ${err.message}` });
    }
}