import logger from "../config/logger.js";

import {
  upsertMonthlyBudget,
  upsertCategoryBudget
} from "../models/budget.model.js";

export const setMonthlyBudget = async (req, res) => {
  try {
    const { month, amount } = req.body;

    if (!month || !amount) {
      return res.status(400).json({
        success: false,
        message: "Month and amount are required"
      });
    }

    const budget = await upsertMonthlyBudget(
      req.user.userId,
      month,
      amount
    );

    res.json({ success: true, budget });

  } catch (error) {
    logger.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const setCategoryBudget = async (req, res) => {
  try {
    const { category, amount } = req.body;

    if (!category || !amount) {
      return res.status(400).json({
        success: false,
        message: "Category and amount are required"
      });
    }

    const budget = await upsertCategoryBudget(
      req.user.userId,
      category,
      amount
    );

    res.json({ success: true, budget });

  } catch (error) {
    logger.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
