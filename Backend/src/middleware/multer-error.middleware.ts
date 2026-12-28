import type { Request, Response, NextFunction } from "express";
import multer from "multer";

export const multerErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Handle Multer-specific errors
  if (error instanceof multer.MulterError) {
    switch (error.code) {
      case "LIMIT_FILE_SIZE":
        return res.status(400).json({
          success: false,
          message: "The file size exceeds the maximum limit of 10 MB.",
        });

      case "LIMIT_FILE_COUNT":
        return res.status(400).json({
          success: false,
          message: "Only one file is allowed per request.",
        });

      case "LIMIT_UNEXPECTED_FILE":
        return res.status(400).json({
          success: false,
          message: `Unexpected file field detected. Please remove it from the form.`,
        });

      default:
        return res.status(500).json({
          success: false,
          message: `Multer error occurred: ${error.message}`,
          code: error.code || "UNKNOWN_ERROR",
        });
    }
  }

  // Handle custom file filter errors (like unsupported file type)
  if (error.message === "Unsupported file type") {
    return res.status(400).json({
      success: false,
      message:
        "This file type is not supported. Please upload JPG, PNG, or PDF files only.",
    });
  }

  // Handle errors passed directly with multer's default error (e.g., from fileFilter)
  if (error.message === "Invalid file type") {
    return res.status(400).json({
      success: false,
      message:
        "The selected file format is not allowed. Supported formats: JPG, PNG, PDF.",
    });
  }

  // Handle any other unexpected errors
  next(error);
};
