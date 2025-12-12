
import express from "express";
import { login, logout, signUp } from "../controllers/auth.controller.js";


const authRouter = express.Router();

// Sign Up Route
authRouter.post("/signup", signUp);

// Login Route
authRouter.post("/login", login);

// logout Route
authRouter.post("/logout", logout);

export default authRouter;



