import dotenv from "dotenv";
import express from "express";
import connectDB from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
