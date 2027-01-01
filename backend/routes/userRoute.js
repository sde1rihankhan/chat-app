import express from "express";
import {
  editProfile,
  getCurrentUser,
  getOtherUsers,
  login,
  logOut,
  search,
  signUp,
} from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { upload } from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/signup", signUp);
userRouter.post("/login", login);
userRouter.post("/logout", logOut);
userRouter.get("/currentUser", isAuthenticated, getCurrentUser);
userRouter.put(
  "/profile",
  isAuthenticated,
  upload.single("image"),
  editProfile
);
userRouter.get("/othersUser", isAuthenticated, getOtherUsers);
userRouter.get("/search", isAuthenticated, search);

export default userRouter;
