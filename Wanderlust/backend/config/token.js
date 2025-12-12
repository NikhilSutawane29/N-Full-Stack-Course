
import jwt from "jsonwebtoken"; // import jsonwebtoken to create and verify tokens

// Function to generate JWT token
const genToken = async (userId) => {
    try {
        let token = await jwt.sign({ userId: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return token;
    } catch (err) {
        console.log("token generation error:", err);
    }
}

export default genToken; 