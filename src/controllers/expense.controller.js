import pool from "../config/db.js";

import {
  getUserExpenses,
  deleteExpenseById,
  getMonthlySummary,
  getCategorySummary,
  getPaginatedExpenses
} from "../models/expense.model.js";

import {
  createExpenseTx,
  getMonthlyExpenseTotalTx,
  getCategoryExpenseTotalTx
} from "../models/expense.model.js";

import {
  getMonthlyBudgetTx,
  getCategoryBudgetTx
} from "../models/budget.model.js";

import {
  createExpenseSchema,
  paginationSchema
} from "../validations/expense.validation.js";

/* ==============================
   ADD EXPENSE (TRANSACTION SAFE)
   ============================== */
export const addExpense = async (req, res, next) => {
  const client = await pool.connect();

  try {
    const validatedData = createExpenseSchema.parse(req.body);
    const { title, amount, category } = validatedData;

    await client.query("BEGIN");

    // 1️⃣ Create expense
    const expense = await createExpenseTx(
      client,
      req.user.userId,
      title,
      amount,
      category
    );

    const warnings = [];
    const currentMonth = new Date().toISOString().slice(0, 7);

    // 2️⃣ Monthly budget check
    const monthlyBudget = await getMonthlyBudgetTx(
      client,
      req.user.userId,
      currentMonth
    );

    if (monthlyBudget) {
      const monthlySpent = await getMonthlyExpenseTotalTx(
        client,
        req.user.userId,
        currentMonth
      );

      if (monthlySpent > Number(monthlyBudget.amount)) {
        warnings.push("Monthly budget exceeded");
      }
    }

    // 3️⃣ Category budget check
    if (category) {
      const categoryBudget = await getCategoryBudgetTx(
        client,
        req.user.userId,
        category
      );

      if (categoryBudget) {
        const categorySpent = await getCategoryExpenseTotalTx(
          client,
          req.user.userId,
          category
        );

        if (categorySpent > Number(categoryBudget.amount)) {
          warnings.push(`${category} category budget exceeded`);
        }
      }
    }

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      expense,
      warnings
    });

  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
};

/* ==============================
   GET ALL EXPENSES (NO PAGINATION)
   ============================== */
export const getExpenses = async (req, res, next) => {
  try {
    const expenses = await getUserExpenses(req.user.userId);
    res.json({ success: true, expenses });
  } catch (error) {
    next(error);
  }
};

/* ==============================
   DELETE EXPENSE
   ============================== */
export const deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedExpense = await deleteExpenseById(
      id,
      req.user.userId
    );

    if (!deletedExpense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    res.json({
      success: true,
      message: "Expense deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

/* ==============================
   MONTHLY SUMMARY
   ============================== */
export const getMonthlyExpenses = async (req, res, next) => {
  try {
    const summary = await getMonthlySummary(req.user.userId);
    res.json({ success: true, summary });
  } catch (error) {
    next(error);
  }
};

/* ==============================
   CATEGORY SUMMARY
   ============================== */
export const getCategoryExpenses = async (req, res, next) => {
  try {
    const summary = await getCategorySummary(req.user.userId);
    res.json({ success: true, summary });
  } catch (error) {
    next(error);
  }
};

/* ==============================
   PAGINATED EXPENSE LIST
   ============================== */
export const getPaginatedExpenseList = async (req, res, next) => {
  try {
    const validatedQuery = paginationSchema.parse(req.query);

    const page = validatedQuery.page || 1;
    const limit = validatedQuery.limit || 10;
    const category = validatedQuery.category;

    const offset = (page - 1) * limit;

    const expenses = await getPaginatedExpenses(
      req.user.userId,
      limit,
      offset,
      category
    );

    res.json({
      success: true,
      page,
      limit,
      count: expenses.length,
      expenses
    });
  } catch (error) {
    next(error);
  }
};
