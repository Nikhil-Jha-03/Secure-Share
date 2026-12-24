import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

import config from "../config/config.ts";
import { prisma } from "../config/prisma.ts";

// Standard error response helper
function sendErrorResponse(
  res: Response,
  message: string,
  statusCode: number,
): void {
  res.status(statusCode).json({
    success: false,
    message,
  });
}

export const isLoggedIn = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // 1. Check Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return sendErrorResponse(res, "Missing Authorization header", 401);
    }

    // 2. Validate Bearer token format
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]?.trim()) {
      return sendErrorResponse(
        res,
        "Invalid authorization header format. Use 'Bearer <token>'",
        401,
      );
    }

    const token = parts[1];

    // 3. Check token length
    if (token.length > 1000) {
      return sendErrorResponse(
        res,
        "Token exceeds maximum allowed length",
        401,
      );
    }

    // 4. Verify JWT token
    let decoded: string | JwtPayload;

    try {
      decoded = jwt.verify(token, config.JWT_SECRET, {
        algorithms: ["HS256"],
      });
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        return sendErrorResponse(
          res,
          "Token has expired. Please log in again.",
          401,
        );
      }

      if (error instanceof jwt.JsonWebTokenError) {
        return sendErrorResponse(res, "Invalid token", 401);
      }

      throw error;
    }

    // 5. Validate decoded payload
    if (typeof decoded === "string" || !decoded.sub) {
      return sendErrorResponse(res, "Invalid token payload", 401);
    }

    // 6. Extract and validate user ID
    const userId = Number(decoded.sub);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return sendErrorResponse(res, "Invalid user ID in token", 401);
    }

    // 7. Find user in database
    const existingUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    // 8. Check whether user exists
    if (!existingUser) {
      return sendErrorResponse(
        res,
        "User not found. Token may be invalid.",
        401,
      );
    }

    // 9. Attach user to request
    req.user = existingUser;

    // 10. Continue to next middleware
    next();
  } catch (error) {
    console.error("Authentication middleware error:", error);

    sendErrorResponse(res, "Authentication service unavailable", 500);
  }
};

