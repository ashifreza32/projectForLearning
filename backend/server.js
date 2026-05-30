import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; 
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

connectDB();
connectCloudinary();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("API Working");
});

//api endpoints

app.use("/api/users", userRouter);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});