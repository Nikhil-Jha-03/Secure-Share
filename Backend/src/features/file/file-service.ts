import type { Response, Request } from "express";
import { prisma } from "../../config/prisma.ts";
import type { ServiceResult } from "../../utils/responses.ts";
import { errorResponse, successResponse } from "../../utils/responses.ts";

export const fileUplaod = (req: Request, res: Response): ServiceResult => {
  // later i can use Promis<ServiceResult> instead of ServiceResult> when using with await
  try {
    console.log("File Endpoint");
    const file = req.files as Express.Multer.File[];

    if (!file) {
      return errorResponse(400, "No file uploaded");
    }
    console.log(file);
    return successResponse(200, "Done", file);
  } catch (error) {
    return errorResponse(500, "Internal server error");
  }
};