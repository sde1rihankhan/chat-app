import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import HomePage from "./pages/HomePage";
import useGetCurrentUser from "./customHooks/getCurrentUser.js";
import { useDispatch, useSelector } from "react-redux";
import Profile from "./pages/Profile.jsx";
import useGetOtherUsers from "./customHooks/getOtherUsers.js";
import { io } from "socket.io-client";
import { setOnlineUsers, setSocket } from "./redux/userSlice.js";

const App = () => {
  useGetCurrentUser();
  useGetOtherUsers();
  const { userData, socket, onlineUsers } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userData?._id) return; // ID aane tak connection na banayein

    if (userData) {
      const socketio = io(import.meta.env.VITE_URL, {
        // Backend se connect karein
        query: { userId: userData._id }, // Handshake mein user ID bhejein
      });

      dispatch(setSocket(socketio));

      socketio.on("getOnlineUsers", (users) => {
        console.log(users);
        dispatch(setOnlineUsers(users));
      });

      // socket.on("hello", (mess)=>{
      //   console.log(mess);
      // })

      return () => socketio.disconnect(); // Cleanup par connection band karein
      
    } else {
      if(socket){
        socket.close(),
        dispatch(setSocket(null))
      }
    }
  }, [userData?._id]); // ID badalne par effect dobara chalayein

  //   backend  me userId undefined kyu aa rahi hai

  // Socket connection first render par ban raha hai, jab userData shayad abhi API se load nahi hua. Aapka useEffect empty dependency array [] ke saath hai, isliye userData update hone par socket dobara connect nahi hota.

  // userData._id available hone ke baad connect karein:

  // useEffect(() => {
  //   if (!userData?._id) return; // ID aane tak connection na banayein

  //   const socket = io(import.meta.env.VITE_URL, { // Backend se connect karein
  //     query: { userId: userData._id }, // Handshake mein user ID bhejein
  //   });

  //   return () => socket.disconnect(); // Cleanup par connection band karein
  // }, [userData?._id]); // ID badalne par effect dobara chalayein
  // Backend par socket.handshake.query.userId sahi hai. Terminal mein undefined dikhne ke bawajood if chal raha hai, to value string "undefined" bhi ho sakti hai, kyunki query values strings hoti hain. Client-side guard isse rokega.

  return (
    <Routes>
      <Route
        path="/"
        element={userData ? <HomePage /> : <Navigate to="/login" />}
      />
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" />}
      />
      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/profile" />}
      />
      <Route
        path="/profile"
        element={userData ? <Profile /> : <Navigate to="/login" />}
      />
    </Routes>
  );
};

export default App;
