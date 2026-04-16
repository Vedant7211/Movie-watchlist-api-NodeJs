import express from "express";
import { config } from "dotenv";
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from './routes/watchListRoutes.js'
import { connectDB , disconnectDB } from "./config/db.js";

config();
connectDB();

const app = express();
const PORT = 3001;

app.use(express.json());
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist",watchlistRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/subscribe", (req, res) => {
  res.json({ message: "subscribe to this channel" });
});

process.on('uncaughtException' , async (error) => {
    console.log(`Uncaught Exception : ${error.message}`);
    await disconnectDB();
    process.exit(1);
})

process.on('unhandledRejection' , async (error) => {
    console.log(`Unhandled Rejection : ${error.message}`);
    await disconnectDB();
    process.exit(1);
})

process.on('SIGTERM' , async(error) => {
    console.log(`SIGTERM signal received`);
    await disconnectDB();
    process.exit(0);
})