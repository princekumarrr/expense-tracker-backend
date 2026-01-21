import { saveOtp, verifyOtp } from "../models/otp.model.js";
import { sendOtpEmail } from "../utils/email.js";
import pool from "../config/db.js";

export const sendOtp = async (user) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await saveOtp(user.id, otp, expiresAt);
  await sendOtpEmail(user.email, otp);
};

export const verifyEmailOtp = async (req, res, next) => {
  try {
    const { userId, otp } = req.body;

    const validOtp = await verifyOtp(userId, otp);
    if (!validOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    await pool.query(
      "UPDATE users SET is_verified = true WHERE id = $1",
      [userId]
    );

    res.json({
      success: true,
      message: "Email verified successfully"
    });
  } catch (error) {
    next(error);
  }
};
export const resendOtp = async (req, res, next) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required"
      });
    }

    const { rows } = await pool.query(
      "SELECT id, email, is_verified FROM users WHERE id = $1",
      [userId]
    );

    const user = rows[0];

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (user.is_verified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified"
      });
    }

    await sendOtp(user);

    res.json({
      success: true,
      message: "OTP resent successfully"
    });

  } catch (error) {
    next(error);
  }
};