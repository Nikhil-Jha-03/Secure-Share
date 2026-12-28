import type { Request, Response } from "express";
import { errorResponse, successResponse } from "../../utils/responses.ts";
import { fileUplaod } from "./file-service.ts";

export const fileController = {
  fileupload: async (req: Request, res: Response) => {
    const result = await fileUplaod(req, res);

    if (result.success) {
      return res.status(result.statusCode).json(result.data);
    } else {
      return res.status(result.statusCode).json(result.message);
    }
  },
};
