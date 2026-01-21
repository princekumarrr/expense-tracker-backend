import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

export const createUser = async (
  name,
  email,
  password,
  isVerified = false
) => {
  const query = `
    INSERT INTO users (name, email, password, is_verified)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [
    name,
    email,
    password,
    isVerified
  ]);
  return rows[0];
};
