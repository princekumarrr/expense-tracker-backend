import logger from "../config/logger.js";
import AppError from "../errors/AppError.js";

const errorHandler = (err, req, res, next) => {
  logger.error(err);

  // Zod validation error
  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      errors: err.issues.map(issue => ({
        field: issue.path[0],
        message: issue.message
      }))
    });
  }

  // Custom application error
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message
    });
  }

  // Unknown / programming error
  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

export default errorHandler;
