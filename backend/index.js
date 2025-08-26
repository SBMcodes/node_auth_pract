import express from "express";
import { connectDB } from "./db/connect_db.js";

import dotenv from "dotenv";

import authRoutes from "./routes/auth.route.js";

dotenv.config();

const PORT = process.env.PORT;

const app = express();

connectDB();

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(3000, () => {
  console.log(`App Started on PORT ${PORT}`);
});
