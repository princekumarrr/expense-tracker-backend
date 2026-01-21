import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  setMonthlyBudget,
  setCategoryBudget
} from "../controllers/budget.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Budgets
 *   description: Budget management APIs
 */

/**
 * @swagger
 * /api/budgets/monthly:
 *   post:
 *     summary: Set monthly budget
 *     tags: [Budgets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [month, amount]
 *             properties:
 *               month:
 *                 type: string
 *                 example: 2026-01
 *               amount:
 *                 type: number
 *                 example: 2000
 *     responses:
 *       200:
 *         description: Monthly budget set successfully
 */
router.post("/monthly", authMiddleware, setMonthlyBudget);

/**
 * @swagger
 * /api/budgets/category:
 *   post:
 *     summary: Set category budget
 *     tags: [Budgets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [category, amount]
 *             properties:
 *               category:
 *                 type: string
 *                 example: Food
 *               amount:
 *                 type: number
 *                 example: 1000
 *     responses:
 *       200:
 *         description: Category budget set successfully
 */
router.post("/category", authMiddleware, setCategoryBudget);

export default router;