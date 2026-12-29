import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { upload } from "../middlewares/multer.js";
import { getMessages, sendMessage } from "../controllers/messageController.js";

const messageRouter = express.Router();

messageRouter.post(
  "/send/:receiver",
  isAuthenticated,
  upload.single("image"),
  sendMessage
);
messageRouter.get("/get/:receiver", isAuthenticated, getMessages);

export default messageRouter;
