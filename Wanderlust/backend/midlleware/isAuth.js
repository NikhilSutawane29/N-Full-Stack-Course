
import jwt from "jsonwebtoken"; 
import dotenv from "dotenv";
dotenv.config();

const isAuth = async (req, res, next) => {
    try {
        let { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ message: "user does not have a token" });
        }
        
        try {
            let verifyToken = jwt.verify(token, process.env.JWT_SECRET);
            if (!verifyToken || !verifyToken.userId) {
                return res.status(401).json({ message: "user does not have a valid token" });
            }

            req.userId = verifyToken.userId;
            next();
        } catch (jwtError) {
            console.log("JWT verification error:", jwtError);
            return res.status(401).json({ message: "Invalid or expired token" });
        }
    } catch (error) {
        console.error("Authentication error:", error);
        return res.status(500).json({ message: `Authentication error: ${error.message}` });
    }
};

export default isAuth;
