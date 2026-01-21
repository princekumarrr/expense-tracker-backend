import pool from "../config/db.js";

export const saveOtp = async (userId, otp, expiresAt) => {
  const query = `
    INSERT INTO email_otps (user_id, otp, expires_at)
    VALUES ($1, $2, $3)
  `;
  await pool.query(query, [userId, otp, expiresAt]);
};

export const verifyOtp = async (userId, otp) => {
  const query = `
    SELECT * FROM email_otps
    WHERE user_id = $1
      AND otp = $2
      AND expires_at > NOW()
    ORDER BY created_at DESC
    LIMIT 1
  `;
  const { rows } = await pool.query(query, [userId, otp]);
  return rows[0];
};