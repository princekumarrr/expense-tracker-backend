import pool from "../config/db.js";

export const createExpense = async (userId, title, amount, category) => {
  const result = await pool.query(
    `INSERT INTO expenses (user_id, title, amount, category)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, title, amount, category]
  );
  return result.rows[0];
};

export const getUserExpenses = async (userId) => {
  const result = await pool.query(
    `SELECT * FROM expenses
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

export const deleteExpenseById = async (expenseId, userId) => {
  const result = await pool.query(
    `DELETE FROM expenses
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [expenseId, userId]
  );
  return result.rows[0];
};
export const getMonthlySummary = async (userId) => {
  const result = await pool.query(
    `SELECT 
       DATE_TRUNC('month', created_at) AS month,
       SUM(amount) AS total
     FROM expenses
     WHERE user_id = $1
     GROUP BY month
     ORDER BY month DESC`,
    [userId]
  );
  return result.rows;
};

export const getCategorySummary = async (userId) => {
  const query = `
    SELECT
      COALESCE(category, 'Uncategorized') AS category,
      SUM(amount)::float AS total
    FROM expenses
    WHERE user_id = $1
    GROUP BY COALESCE(category, 'Uncategorized')
    ORDER BY total DESC;
  `;

  const { rows } = await pool.query(query, [userId]);
  return rows;
};
export const getPaginatedExpenses = async (
  userId,
  limit,
  offset,
  category
) => {
  let query = `
    SELECT *
    FROM expenses
    WHERE user_id = $1
  `;
  const values = [userId];

  if (category) {
    query += ` AND category = $2`;
    values.push(category);
  }

  query += `
    ORDER BY created_at DESC
    LIMIT $${values.length + 1}
    OFFSET $${values.length + 2}
  `;

  values.push(limit, offset);

  const result = await pool.query(query, values);
  return result.rows;
};
export const getMonthlyExpenseTotal = async (userId, month) => {
  const query = `
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM expenses
    WHERE user_id = $1
      AND TO_CHAR(created_at, 'YYYY-MM') = $2
  `;
  const { rows } = await pool.query(query, [userId, month]);
  return Number(rows[0].total);
};

export const getCategoryExpenseTotal = async (userId, category) => {
  const query = `
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM expenses
    WHERE user_id = $1
      AND category = $2
  `;
  const { rows } = await pool.query(query, [userId, category]);
  return Number(rows[0].total);
};
export const createExpenseTx = async (client, userId, title, amount, category) => {
  const query = `
    INSERT INTO expenses (user_id, title, amount, category)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;
  const { rows } = await client.query(query, [
    userId,
    title,
    amount,
    category
  ]);
  return rows[0];
};

export const getMonthlyExpenseTotalTx = async (client, userId, month) => {
  const query = `
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM expenses
    WHERE user_id = $1
      AND TO_CHAR(created_at, 'YYYY-MM') = $2;
  `;
  const { rows } = await client.query(query, [userId, month]);
  return Number(rows[0].total);
};

export const getCategoryExpenseTotalTx = async (client, userId, category) => {
  const query = `
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM expenses
    WHERE user_id = $1
      AND category = $2;
  `;
  const { rows } = await client.query(query, [userId, category]);
  return Number(rows[0].total);
};
