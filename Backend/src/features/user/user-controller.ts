import type { Request, Response } from "express";
import userService from "./user-service.ts";

const userController = {
  // GET /me - Get current authenticated user's profile
  me: async (req: Request, res: Response) => {
    const result = await userService.getMeService(req, res);
    
    if (result.success) {
      return res.status(200).json(result.data);
    } else {
      return res.status(result.statusCode || 401).json({
        success: false,
        message: result.message,
      });
    }
  },

  // GET /user/:id - Get user by ID
  
  getById: async (req: Request, res: Response) => {
    const result = await userService.getUserByIdService(req, res);
    
    if (result.success) {
      return res.status(200).json(result.data);
    } else {
      return res.status(result.statusCode || 400).json({
        success: false,
        message: result.message,
      });
    }
  },

  // PUT /me - Update current authenticated user's profile
  updateProfile: async (req: Request, res: Response) => {
    const result = await userService.updateProfileService(req, res);
    
    if (result.success) {
      return res.status(200).json(result.data);
    } else {
      return res.status(result.statusCode || 500).json({
        success: false,
        message: result.message,
      });
    }
  },
};

export default userController;