import express from "express";
import cors from "cors";
import morgan from "morgan";

/* ROUTES */
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import expenseRoutes from "./routes/expense.routes.js";
import budgetRoutes from "./routes/budget.routes.js";

/* SECURITY & LOGGING */
import logger from "./config/logger.js";
import errorHandler from "./middlewares/error.middleware.js";
import { globalLimiter, authLimiter } from "./middlewares/rateLimit.middleware.js";

const app = express();

/* ==============================
   GLOBAL MIDDLEWARES
   ============================== */
app.use(cors());
app.use(express.json()); // 🔴 REQUIRED FOR req.body

/* ==============================
   TEMP GLOBAL REQUEST LOGGER
   (REMOVE AFTER DEBUGGING)
   ============================== */
app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});

/* ==============================
   RATE LIMITING
   ============================== */
app.use(globalLimiter);

/* ==============================
   HTTP REQUEST LOGGING
   ============================== */
app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim())
    }
  })
);

/* ==============================
   API ROUTES
   ============================== */
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budgets", budgetRoutes);

/* ==============================
   HEALTH CHECK
   ============================== */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Expense Tracker API is running"
  });
});

/* ==============================
   GLOBAL ERROR HANDLER
   ============================== */
app.use(errorHandler);

export default app;