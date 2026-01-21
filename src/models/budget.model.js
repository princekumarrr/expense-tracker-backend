import pool from "../config/db.js";

/* ==============================
   MONTHLY BUDGET UPSERT
   ============================== */
export const upsertMonthlyBudget = async (userId, month, amount) => {
  const query = `
    INSERT INTO budgets (user_id, type, month, amount)
    VALUES ($1, 'monthly', $2, $3)
    ON CONFLICT (user_id, type, month)
    DO UPDATE
      SET amount = EXCLUDED.amount
    RETURNING
      id,
      month,
      amount,
      created_at;
  `;

  const { rows } = await pool.query(query, [userId, month, amount]);
  return rows[0];
};

/* ==============================
   CATEGORY BUDGET UPSERT
   ============================== */
export const upsertCategoryBudget = async (userId, category, amount) => {
  const query = `
    INSERT INTO budgets (user_id, type, category, amount)
    VALUES ($1, 'category', $2, $3)
    ON CONFLICT (user_id, type, category)
    DO UPDATE
      SET amount = EXCLUDED.amount
    RETURNING
      id,
      category,
      amount,
      created_at;
  `;

  const { rows } = await pool.query(query, [userId, category, amount]);
  return rows[0];
};
export const getMonthlyBudget = async (userId, month) => {
  const query = `
    SELECT amount
    FROM budgets
    WHERE user_id = $1
      AND type = 'monthly'
      AND month = $2
  `;
  const { rows } = await pool.query(query, [userId, month]);
  return rows[0];
};

export const getCategoryBudget = async (userId, category) => {
  const query = `
    SELECT amount
    FROM budgets
    WHERE user_id = $1
      AND type = 'category'
      AND category = $2
  `;
  const { rows } = await pool.query(query, [userId, category]);
  return rows[0];
};
export const getMonthlyBudgetTx = async (client, userId, month) => {
  const query = `
    SELECT amount
    FROM budgets
    WHERE user_id = $1
      AND type = 'monthly'
      AND month = $2;
  `;
  const { rows } = await client.query(query, [userId, month]);
  return rows[0];
};

export const getCategoryBudgetTx = async (client, userId, category) => {
  const query = `
    SELECT amount
    FROM budgets
    WHERE user_id = $1
      AND type = 'category'
      AND category = $2;
  `;
  const { rows } = await client.query(query, [userId, category]);
  return rows[0];
};

