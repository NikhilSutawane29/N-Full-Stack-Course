
import express from 'express';
import isAuth from '../midlleware/isAuth.js';
import { getcurrentUser } from '../controllers/user.controller.js';

let userRouter = express.Router();

userRouter.get("/currentUser", isAuth, getcurrentUser);

export default userRouter;
