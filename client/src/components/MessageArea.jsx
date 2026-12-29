import { ArrowLeftIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import userdp from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import { IoSend } from "react-icons/io5";
import EmojiPicker from "emoji-picker-react";
import axios from "axios";
import { setMessages } from "../redux/messagesSlice";
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";

const MessageArea = () => {
  const { selectedUser, userData, socket } = useSelector((state) => state.user);
  const { messages } = useSelector((state) => state.message);
  const [showPicker, setShowPicker] = useState(false);
  let dispatch = useDispatch();
  const [input, setInput] = useState("");
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  let image = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    console.log(file);
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.length == 0 && backendImage == null) {
      return;
    }
    try {
      let formData = new FormData();
      formData.append("message", input);

      if (backendImage) {
        formData.append("image", backendImage);
      }
      let result = await axios.post(
        `${import.meta.env.VITE_URL}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true }
      );
      dispatch(setMessages([...messages, result.data]));
      setInput("");
      setBackendImage(null);
      setFrontendImage(null);
    } catch (error) {
      console.log(error);
    }
  };

  const onEmojiClick = (emojiData) => {
    setInput((prevInput) => prevInput + emojiData.emoji);
    setShowPicker(false);
  };

  useEffect(() => {
    // Socket se naya message receive karo.
    const handleNewMessage = (newMessage) => {
    // Existing array mein naya message add karo.
      dispatch(setMessages([...messages, newMessage]));
    };

    // Listener register karo.
    socket.on("newMessage", handleNewMessage);

    // Cleanup mein isi listener ko remove karo.
    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, messages, dispatch]); // Dependencies change hone par listener update karo.

  // useEffect(() => {
  //  socket.on("newMessage",(messages)=>{
  //   console.log(messages);
  //   dispatch(setMessages([...messages, messages]))
  //  })

  //  return () => socket.off("newMessage")
  // }, [messages, setMessages])

  return (
    <div
      className={`lg:w-[70%] relative ${
        selectedUser ? "block" : "hidden"
      } lg:block w-full h-full bg-slate-200 border-l-2 border-gray-300`}
    >
      {selectedUser && (
        <div className="w-full h-dvh flex flex-col">
          <div className=' className="w-full h-25 bg-[#1797c2] rounded-b-[30px] shadow-gray-400 shadow-lg flex items-center px-5 gap-5'>
            <div
              className="cursor-pointer text-white hover:text-gray-800 hover:bg-white rounded-full p-1"
              onClick={() => dispatch(setSelectedUser(null))}
            >
              <ArrowLeftIcon />
            </div>
            <div
              // onClick={() => navigate("/profile")}
              className="w-11 h-11 rounded-full flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer bg-white"
            >
              <img
                className="h-full rounded-full object-cover"
                src={selectedUser?.image || userdp}
                alt=""
              />
            </div>
            <h1 className="text-white font-semibold text-lg">
              {selectedUser?.name || selectedUser?.userName || "User"}
            </h1>
          </div>

          <div className="w-full h-[75%] flex flex-col py-10 px-5 overflow-auto gap-3">
            {showPicker && (
              <div className="absolute bottom-30 left-5">
                <EmojiPicker
                  width={250}
                  height={350}
                  className="shadow-lg z-[100]"
                  onEmojiClick={onEmojiClick}
                />
              </div>
            )}
            {messages?.map((message) =>
              message.sender === userData._id ? (
                <SenderMessage
                  key={message._id}
                  image={message.image}
                  message={message.message}
                />
              ) : (
                <ReceiverMessage
                  key={message._id}
                  image={message.image}
                  message={message.message}
                />
              )
            )}
          </div>

          <div className="w-full lg:w-[70%] h-25 fixed bottom-5 flex items-center justify-center">
            <img
              src={frontendImage}
              alt=""
              className="w-20 absolute bottom-30 right-1/5 rounded-lg shadow-gray-500 shadow-lg"
            />

            <form
              onSubmit={handleSendMessage}
              className="w-[95%] lg:w-[70%] h-15 rounded-full bg-[#1797c2] shadow-gray-500 shadow-lg flex items-center gap-5 px-5"
            >
              <div onClick={() => setShowPicker((prev) => !prev)}>
                <RiEmojiStickerLine className="w-7 h-7 text-white cursor-pointer" />
              </div>

              <input
                type="file"
                accept="image/*"
                ref={image}
                onChange={handleImage}
                hidden
              />
              <input
                type="text"
                onChange={(e) => setInput(e.target.value)}
                value={input}
                className="w-full h-full px-3 outline-none border-0 text-lg text-white placeholder:text-white"
                placeholder="Message"
              />

              <div onClick={() => image.current.click()}>
                <FaImages className="w-7 h-7 text-white cursor-pointer" />
              </div>
              {input.length > 0 || backendImage != null && (
                <button>
                  <IoSend className="w-7 h-7 text-white cursor-pointer" />
                </button>
              )}
            </form>
          </div>
        </div>
      )}

      {!selectedUser && (
        <div className="w-full h-full flex flex-col justify-center items-center">
          <h1 className="text-gray-700 font-bold text-4xl">
            Welcome to Chatly
          </h1>
          <span className="text-gray-700 font-semibold text-2xl">
            Chat Friendly !
          </span>
        </div>
      )}
    </div>
  );
};

export default MessageArea;
