import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import userdp from "../assets/user.png";

const ReceiverMessage = ({ image, message }) => {
  const { selectedUser } = useSelector((state) => state.user);

  let scroll = useRef();
  useEffect(() => {
    scroll.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="flex items-start gap-2.5">
      <div
        // onClick={() => navigate("/profile")}
        className="w-10 h-10 rounded-full flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer bg-white"
      >
        <img
          className="h-full rounded-full object-cover"
          src={selectedUser.image || userdp}
          alt=""
        />
      </div>
      <div
        ref={scroll}
        className="w-fit max-w-[500px] px-5 py-2.5 bg-[rgb(23,151,194)] text-white text-lg rounded-tl-none rounded-2xl relative left-0 shadow-gray-400 shadow-lg gap-2.5 flex flex-col"
      >
        {image && (
          <img
            src={image}
            alt=""
            className="w-[150px] rounded-lg"
            onLoad={handleImageScroll}
          />
        )}
        {message && <span>{message}</span>}
      </div>
    </div>
  );
};

export default ReceiverMessage;
