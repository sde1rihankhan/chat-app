import http from "http";
import express from "express";
import { Server } from "socket.io";

let app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://chat-app-b9q9.vercel.app/login",
  },
});

const userSocketMap = {}
export const getReceiverSocketId = (receiver)=>{
    return userSocketMap[receiver]
}

io.on("connection", (socket) => { //socket matlab user
//   console.log(`socket ${socket.id} connected`);
    const userId = socket.handshake.query.userId
    if(userId != undefined){
        // console.log(userId);
        userSocketMap[userId] = socket.id
        //userSocketMap[userId] ke ander userId key ho jaygi or is userId ki value socket.id daldegge
        // userId current user ki id jo online hai
        //userId:socket.id key value pair
        //userId:socket.id
        // or ase userSocketMap ke ander store ho jaygi user ki id
    }
    io.emit("getOnlineUsers",Object.keys(userSocketMap))

    socket.on("disconnect",()=>{
        delete userSocketMap[userId]
        io.emit("getOnlineUsers",Object.keys(userSocketMap))
    })
//   io.emit("hello", "hello user")
});

export { app, server, io };
