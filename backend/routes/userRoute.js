import express from "express";
import { editProfile, getCurrentUser, login, logOut, signUp } from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { upload } from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/signup", signUp);
userRouter.post("/login", login);
userRouter.get("/logout", logOut);
userRouter.get("/currentUser", isAuthenticated,getCurrentUser);
userRouter.put("/profile", isAuthenticated,upload.single("image"),editProfile);

export default userRouter;
