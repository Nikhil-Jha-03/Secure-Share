import jwt from "jsonwebtoken";
import type { Request } from "express";
import config from "../config/config.ts";

export const isLoggedIn = (req: Request, res: any, next: any): void => {
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (!authHeader) {
    return next(new Error("Missing Authorization header"));
  }

  // Handle Bearer token format
  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return next(new Error("Invalid authorization header format"));
  }

  const token = parts[1];

  // Check for empty token
  if (!token || token.trim() === "") {
    return next(new Error("Empty token provided"));
  }

  // Verify the token with proper error handling
  try {
    const tokenLength = token.length;

    // JWT tokens typically have a reasonable length (max around 1000 chars)
    if (tokenLength > 1000) {
      return next(new Error("Token exceeds maximum allowed length"));
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);

    // Attach user information to request for downstream use
    // req.user = decoded;
    return next()
  } catch (error: any) {

    if (error.name === "JsonWebTokenError") {

      console.warn("JWT validation failed - invalid token:", error.message);
      return next(new Error("Invalid token"));
    } else if (error.name === "TokenExpiredError") {

      console.warn("JWT validation failed - token expired");
      return next(new Error("Token has expired. Please log in again."));
    } else if (error.message?.includes("undefined")) {
      console.error("JWT_SECRET environment variable is not configured");
      return next(new Error("Authentication service unavailable"));
    }

    // Handle any other unexpected errors
    console.error("JWT validation error:", error);
    return next(new Error("Invalid token or authentication failed"));
  }
};

// Improve this middleware and also then work on the file handling