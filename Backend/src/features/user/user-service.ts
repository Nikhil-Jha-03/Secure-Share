import type { Request, Response } from "express";
import { errorResponse, successResponse } from "../../utils/responses.ts";
import { updateUserSchema } from "./user-schema.ts";
import { prisma } from "../../config/prisma.ts";
import type { ServiceResult } from "../auth/auth-service.ts";

// Get current authenticated user's profile (for /me endpoint)
const getMeService = async (
  req: Request,
  _res: Response,
): Promise<ServiceResult> => {
 
  try {
    // Extract user from token that was already validated by isLoggedIn middleware
    const decoded = (req as any).user;
    
    if (!decoded) {
      return errorResponse(401, "User session not found");
    }

    return successResponse(200, "Profile fetched successfully", decoded);
  } catch (error) {
    console.error("Get me service error:", error);
    if (typeof error === "object" && error !== null && "code" in error) {
      const errorCode = error.code as string;
      if (errorCode === "P2025") {
        return errorResponse(401, "User not found");
      }
    }
    return errorResponse(500, "Unable to fetch profile. Please try again");
  }
};

// Get user by ID (for /user/:id endpoint)
const getUserByIdService = async (
  req: Request,
  _res: Response,
): Promise<ServiceResult> => {
  const userId = Number(req.params.id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return errorResponse(400, "Invalid user ID");
  }

  try {
    // Fetch user from database using prisma directly (not req.prisma)
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      return errorResponse(404, "User not found");
    }

    return successResponse(200, "User fetched successfully", user);
  } catch (error) {
    console.error("Get user by ID service error:", error);
    return errorResponse(500, "Unable to fetch user. Please try again");
  }
};

// Update current authenticated user's profile
const updateProfileService = async (
  req: Request,
  _res: Response,
): Promise<ServiceResult> => {
  // Parse and validate request body
  const parsed = updateUserSchema.safeParse(req.body);
  
  if (!parsed.success) {
    return errorResponse(400, "Name and email are required");
  }

  try {
    // Get current user from token (from isLoggedIn middleware)
    const currentUser = (req as any).user;

    if (!currentUser) {
      return errorResponse(401, "Unauthorized. Please log in first.");
    }

    // Update user in database using prisma directly (not req.prisma)
    const updatedUser = await prisma.user.update({
      where: { id: currentUser.id },
      data: {
        name: parsed.data.name || currentUser.name,
        email: parsed.data.email || currentUser.email,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    return successResponse(200, "Profile updated successfully", updatedUser);
  } catch (error) {
    console.error("Update profile service error:", error);
    
    if (typeof error === "object" && error !== null && "code" in error) {
      const errorCode = error.code as string;
      if (errorCode === "P2002") {
        return errorResponse(409, "Email already taken");
      }
    }

    return errorResponse(500, "Unable to update profile. Please try again");
  }
};

export default { getMeService, getUserByIdService, updateProfileService };
