import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRoute.js";
import messageRouter from "./routes/messageRoutes.js";
import { app, server } from "./socket/socket.js";



app.use(
  cors({
   // Deployed frontend ko backend API call karne ki permission dein.
   // Agar authentication cookies use hoti hain to credentials allow karein.
    origin: "https://chat-app-b9q9-xp47zbefr-sde1rihankhans-projects.vercel.app",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser())
app.get("/", (req, res) => {
  res.send("server start");
});
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)
// MongoDB connection
await connectDB()

const PORT = process.env.PORT || 8000; // .env mein PORT na ho to 5000 use karo.
server.listen(PORT, () => { // Express server ko is port par start karo.
  console.log(`Server running at http://localhost:${PORT}`); // URL terminal mein dikhao.
}); // Listen callback close karo.


export default app;

