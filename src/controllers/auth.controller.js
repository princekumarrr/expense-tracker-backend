import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../config/logger.js";

import {
  findUserByEmail,
  createUser
} from "../models/user.model.js";

import { sendOtp } from "./otp.controller.js";

import {
  BadRequestError,
  UnauthorizedError,
  ConflictError
} from "../errors/httpErrors.js";

/* ==============================
   REGISTER (EMAIL OTP ENABLED)
   ============================== */
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new BadRequestError("All fields are required");
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      throw new ConflictError("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user as UNVERIFIED
    const newUser = await createUser(
      name,
      email,
      hashedPassword,
      false // is_verified = false
    );

    // Send OTP email
    await sendOtp(newUser);

    res.status(201).json({
      success: true,
      message: "OTP sent to your email",
      userId: newUser.id
    });

  } catch (error) {
    logger.error("Register Error", error);
    next(error);
  }
};

/* ==============================
   LOGIN (ONLY VERIFIED USERS)
   ============================== */
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new BadRequestError("Email and password are required");
    }

    const user = await findUserByEmail(email);
    if (!user) {
      throw new UnauthorizedError("Invalid credentials");
    }

    if (!user.is_verified) {
      throw new UnauthorizedError("Please verify your email first");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedError("Invalid credentials");
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (error) {
    logger.error("Login Error", error);
    next(error);
  }
};