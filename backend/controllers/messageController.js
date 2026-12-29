import uploadOnCloudinary from "../config/cloudinary.js";
import Conversation from "../models/conversationModel.js";
import Message from "../models/messageModel.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req, resp) => {
  try {
    const sender = req.userId;
    console.log(sender);
    const { receiver } = req.params;
    console.log(receiver);
    const { message } = req.body;
    console.log(message);

    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }

    // partcipants matlab ye chack karna hai ki partcipants me sender or receiver
    // hai or unhine phele kabhi conversation ki hai agar ki hai to usi conversation
    // ko aga puch kare matlab usi conversation se hi start kate
    let conversation = await Conversation.findOne({
      partcipants: { $all: [sender, receiver] },
    });

    // newMessage bhejna
    let newMessage = await Message.create({
      sender,
      receiver,
      message,
      image,
    });

    //conversation nahi hai to new conversation create karege
    if (!conversation) {
      conversation = await Conversation.create({
        partcipants: [sender, receiver],
        messages: [newMessage._id],
      });
    } else {
      //agar conversation hai to ushi conversation me new conversation push karo
      conversation.messages.push(newMessage._id);
      await conversation.save();
    }

    const receiverSocketId = getReceiverSocketId(receiver)
    if(receiverSocketId){
      io.to(receiverSocketId).emit("newMessage", newMessage)
    }

    return resp.status(201).json(newMessage);
  } catch (error) {
    console.error(error.stack)
    return resp.status(500).json({ message: `Send Message error ${error}` });
  }
};

export const getMessages = async (req, resp) => {
  try {
    const sender = req.userId;
    const { receiver } = req.params;

    let conversation = await Conversation.findOne({
      partcipants: { $all: [sender, receiver] },
    }).populate("messages");

    if (!conversation) {
      return resp.status(200).json([]);
    }

    return resp.status(200).json(conversation.messages);

  } catch (error) {
    return resp.status(500).json({
      message: `Get Message error: ${error.message}`,
    });
  }
};
