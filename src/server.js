import dotenv from "dotenv";
dotenv.config(); // 👈 load .env FIRST

import app from "./app.js";
import logger from "./config/logger.js";
import { validateEnv } from "./config/env.js";

/* ==============================
   FAIL FAST IF ENV IS INVALID
   ============================== */
validateEnv();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
