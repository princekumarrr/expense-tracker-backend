import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

import {
  addExpense,
  getExpenses,
  deleteExpense,
  getMonthlyExpenses,
  getCategoryExpenses,
  getPaginatedExpenseList
} from "../controllers/expense.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Expenses
 *   description: Expense management APIs
 */

/**
 * @swagger
 * /api/expenses/summary/monthly:
 *   get:
 *     summary: Get monthly expense summary
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly summary fetched
 */
router.get("/summary/monthly", authMiddleware, getMonthlyExpenses);

/**
 * @swagger
 * /api/expenses/summary/category:
 *   get:
 *     summary: Get category-wise expense summary
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Category summary fetched
 */
router.get("/summary/category", authMiddleware, getCategoryExpenses);

/**
 * @swagger
 * /api/expenses/list:
 *   get:
 *     summary: Get paginated expense list
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           example: Food
 *     responses:
 *       200:
 *         description: Paginated expenses fetched
 */
router.get("/list", authMiddleware, getPaginatedExpenseList);

/**
 * @swagger
 * /api/expenses:
 *   post:
 *     summary: Add a new expense
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, amount]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Dinner
 *               amount:
 *                 type: number
 *                 example: 1500
 *               category:
 *                 type: string
 *                 example: Food
 *     responses:
 *       201:
 *         description: Expense added successfully
 */
router.post("/", authMiddleware, addExpense);

/**
 * @swagger
 * /api/expenses:
 *   get:
 *     summary: Get all expenses
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Expenses fetched successfully
 */
router.get("/", authMiddleware, getExpenses);

/**
 * @swagger
 * /api/expenses/{id}:
 *   delete:
 *     summary: Delete an expense by ID
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Expense deleted successfully
 */
router.delete("/:id", authMiddleware, deleteExpense);

export default router;