import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config/config.ts";
import { prisma } from "../../config/prisma.ts";
import { loginSchema, registerSchema } from "./auth-schema.ts";
import { errorResponse, successResponse } from "../../utils/responses.ts";

export interface ServiceResult {
  success: boolean;
  message: string;
  statusCode?: number;
  data?: {
    user: { id: number; name: string; email: string };
    token?: string;
  };
}

const loginService = async (
  req: Request,
  _res: Response,
): Promise<ServiceResult> => {
  const parsed = loginSchema.safeParse(req.body);
  
  if (!parsed.success) {
    return errorResponse(400, "A valid email and password are required");
  }
  
  const { email, password } = parsed.data;
  
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    
    if (!user?.password || !(await bcrypt.compare(password, user.password))) {
      return errorResponse(401, "Invalid email or password");
    }
    
    const token = jwt.sign({}, config.JWT_SECRET, {
      subject: String(user.id),
      expiresIn: "1h",
      algorithm: "HS256",
    });

    _res.setHeader("Authorization", `Bearer ${token}`); // Set the token in the response header
    
    return successResponse(200, "Login successful", {
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    console.error("Login service error:", error);
    return errorResponse(500, "Unable to log in. Please try again");
  }
};

const registerService = async (
  req: Request,
  _res: Response,
): Promise<ServiceResult> => {

  const parsed = registerSchema.safeParse(req.body);
  
  if (!parsed.success) {
    const hasInvalidIdentity = parsed.error.issues.some(
      (issue) => issue.path[0] !== "password",
    );
    
    return errorResponse(400, hasInvalidIdentity
      ? "Name and a valid email are required"
      : "Password must be at least 8 characters");
  }
  
  const { name, email, password } = parsed.data;
  
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: await bcrypt.hash(password, 12),
      },
      select: { id: true, name: true, email: true },
    });
    
    return successResponse(200, "Registration successful", { user });
  } catch (error) {
    console.error("Register service error:", error);
    
    if (typeof error === "object" && error !== null && "code" in error) {
      const errorCode = error.code as string;
      if (errorCode === "P2002") {
        return errorResponse(409, "An account with this email already exists");
      }
    }
    
    return errorResponse(500, "Unable to register. Please try again");
  }
};

export default { loginService, registerService };
