// this code is for getting the current user details

import User from "../models/user.model.js";

export const getcurrentUser = async (req, res) => {
    try {
        let user = await User.findById(req.userId).select("-password").populate("listings", "title image1 image2 image3 description rent category city landmark");
        if(!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({ user });

    } catch (error) {
        return res.status(500).json({ message: `Internal server error ${error.message}` });
    }
}
