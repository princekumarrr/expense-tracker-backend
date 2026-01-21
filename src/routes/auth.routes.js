import express from "express";

import {
  registerUser,
  loginUser
} from "../controllers/auth.controller.js";

import {
  verifyEmailOtp,
  resendOtp
} from "../controllers/otp.controller.js";

import {
  forgotPassword,
  resetPassword
} from "../controllers/password.controller.js";

const router = express.Router();

/* ==============================
   AUTH ROUTES
   ============================== */

// Register (creates user + sends OTP)
router.post("/register", registerUser);

// Login (only verified users allowed)
router.post("/login", loginUser);

// Verify Email OTP
router.post("/verify-otp", verifyEmailOtp);

// Resend Email OTP
router.post("/resend-otp", resendOtp);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;