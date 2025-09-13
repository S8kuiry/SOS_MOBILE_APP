import express from "express";
import { fetchUser, login, signUp} from "../controller/userController.js";
import upload from "../config/multer.js";

const userRouter = express.Router();


userRouter.post('/signup',signUp)
userRouter.post('/login',login)
userRouter.get('/fetch-user',fetchUser)

export default userRouter;
