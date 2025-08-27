import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateVerificationCode } from "../utils/generateVerificationCode.js";
import { generateJwtToken } from "../utils/generateJwtToken.js";
import { setCookie } from "../utils/setCookie.js";

// Check all the fields in request body exists
// Check if user already exists
// Hash the given password
// Store the Data in DB
// Generate JWT Token For User
// Send tht JWT Token as a cookie
export const signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      throw new Error("All fields are not provided");
    }
    const userExists = await User.findOne({ email });

    // Check if user already exists
    if (userExists) {
      throw new Error("User already exists!");
    }

    // Hash the given password
    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = generateVerificationCode();

    const user = new User({
      email,
      password: hashedPassword,
      name,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // Expires in 24 Hours
    });

    // Saving to DB
    await user.save();

    // Generate JWT Token For User
    const jwtToken = generateJwtToken(user._id);

    // Send tht JWT Token as a cookie
    setCookie(res, "token", jwtToken, 7 * 24 * 60 * 60 * 1000);

    return res.status(201).json({
      success: true,
      data: {
        ...user._doc,
        password: null,
      },
      message: "User Successfully Created!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: {},
      message: error.message,
    });
  }
};

// Check if user exists with given email
// Compare given password with the stored hashed password
// Generate JWT Token and send it as a cookie
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExists = await User.findOne({ email });

    if (!userExists) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "User does not exists!",
      });
    }

    const user = userExists;
    const isSame = await bcrypt.compare(password, user.password);

    if (!isSame) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "Wrong Password!",
      });
    }

    // Generate JWT Token For User
    const jwtToken = generateJwtToken(user._id);

    // Send tht JWT Token as a cookie
    setCookie(res, "token", jwtToken, 7 * 24 * 60 * 60 * 1000);

    return res.status(200).json({
      success: true,
      data: {
        ...user._doc,
        password: null,
      },
      message: "User Login Successful!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: {},
      message: error.message,
    });
  }
};

export const logout = async (req, res) => {
  // Clear the JWT cookie token
  res.send("Logging Out...");
};
