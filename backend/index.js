import express from "express";
import { clearDB, connectDB } from "./db/connect_db.js";

import dotenv from "dotenv";

import authRoutes from "./routes/auth.route.js";

dotenv.config();

const PORT = process.env.PORT || 3456;

connectDB();
// clearDB();

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(3000, () => {
  console.log(`App Started on PORT ${PORT}`);
});
