import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { sendOtp } from "./otp.controller.js";
import {
  BadRequestError
} from "../errors/httpErrors.js";

/* ==============================
   FORGOT PASSWORD (SEND OTP)
   ============================== */
export const forgotPassword = async (req, res, next) => {
  try {
    console.log("FORGOT PASSWORD HIT:", req.body);
    const { email } = req.body;

    if (!email) {
      throw new BadRequestError("Email is required");
    }

    // Find user
    const { rows } = await pool.query(
      "SELECT id, email FROM users WHERE email = $1",
      [email]
    );

    const user = rows[0];

    // 🔐 Security: do NOT reveal user existence
    if (!user) {
      return res.json({
        success: true,
        message: "If this email exists, an OTP has been sent"
      });
    }

    // ✅ Send OTP email
    await sendOtp(user);

    return res.json({
      success: true,
      message: "Password reset OTP sent",
      userId: user.id
    });

  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);
    next(error);
  }
};

/* ==============================
   RESET PASSWORD
   ============================== */
export const resetPassword = async (req, res, next) => {
  try {
    const { userId, newPassword } = req.body;

    if (!userId || !newPassword) {
      throw new BadRequestError("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query(
      "UPDATE users SET password = $1 WHERE id = $2",
      [hashedPassword, userId]
    );

    return res.json({
      success: true,
      message: "Password reset successfully"
    });

  } catch (error) {
    console.error("RESET PASSWORD ERROR:", error);
    next(error);
  }
};
