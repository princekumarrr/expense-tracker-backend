import rateLimit from "express-rate-limit";

/* ==============================
   GLOBAL RATE LIMITER
   ============================== */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later."
  }
});

/* ==============================
   AUTH RATE LIMITER (STRICT)
   ============================== */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === "production" ? 5 : 100,
  message: {
    success: false,
    message: "Too many attempts. Please try again later."
  }
});