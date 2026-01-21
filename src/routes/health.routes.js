import express from "express";
import pool from "../config/db.js";

const router = express.Router();

/**
 * @route GET /health
 * @desc Basic health check
 */
router.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * @route GET /ready
 * @desc Readiness check (DB connectivity)
 */
router.get("/ready", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      status: "READY",
      database: "CONNECTED",
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(503).json({
      status: "NOT_READY",
      database: "DISCONNECTED",
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
