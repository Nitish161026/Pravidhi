import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import suggestionRoutes from "./routes/suggestionRoutes.js";
import supportRoutes from "./routes/supportRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;

//Database connection
connectDB();

//Access
app.use("/api/users", userRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/suggestions", suggestionRoutes);
app.use("/api/support", supportRoutes);
app.use('/uploads', express.static('uploads'));

// Test route
app.get("/", (req, res) => {
  res.send("Server is running and connected to MongoDB Atlas!");
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
