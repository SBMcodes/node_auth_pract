import mongoose from "mongoose";
import { User } from "../models/User.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URL);
    console.log(`MongoDB Connected ${conn.connection.host}`);
  } catch (error) {
    console.log("Error Connecting TO Database!");
    console.log(error);
    process.exit(1);
  }
};

export const clearDB = async () => {
  await User.deleteMany({});
};
