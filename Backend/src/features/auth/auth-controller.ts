import type { Request, Response } from "express";
import authService, { type ServiceResult } from "./auth-service.ts";
import { errorResponse , successResponse } from "../../utils/responses.ts";

// send req.body data from here pass throung this function
const authController = {
    
    login: async (req: Request, res: Response) => {

        const result : ServiceResult  = await authService.loginService(req, res);
        if (result.success) {
            return res.status(200).json(result.data); // success response

            successResponse(200, result.message, result.data);
        } else {
            errorResponse(result.statusCode ?? 400, result.message);
        }
    },

    register: async (req: Request, res: Response) => {
        const result = await authService.registerService(req, res);
        if (result.success) {
            
            return res.status(201).json(result.data);
        } else {
            return res.status(result.statusCode ?? 400).json({
                success: false,
                message: result.message,
                });

            errorResponse(result.statusCode ?? 400, result.message);
        }
    }
}

export default authController;
