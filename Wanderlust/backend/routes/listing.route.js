
import express from 'express';
import isAuth from '../midlleware/isAuth.js';
import { addListing, deleteListing, getListing } from '../controllers/listing.controller.js';
import upload from '../midlleware/multer.js'
import { findListing } from '../controllers/listing.controller.js';
import { updateListing } from '../controllers/listing.controller.js';

// create a router
let listingRouter = express.Router();

// route to add a listing
listingRouter.post("/add", isAuth, upload.fields([
    { name: 'image1', maxCount: 1 },
    { name: 'image2', maxCount: 1 },
    { name: 'image3', maxCount: 1 }
]), addListing);


// route to get all listings
listingRouter.get("/get", getListing);
// Allow anyone to view listing details without authentication
listingRouter.get("/findListingById/:id", findListing);

// delete listing route
listingRouter.delete("/delete/:id", isAuth, deleteListing);

// update listing route
listingRouter.post("/update/:id", isAuth, upload.fields([
    { name: 'image1', maxCount: 1 },
    { name: 'image2', maxCount: 1 },
    { name: 'image3', maxCount: 1 }
]), updateListing);




export default listingRouter;