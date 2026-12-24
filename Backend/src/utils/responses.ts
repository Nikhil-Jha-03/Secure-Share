import type { Response } from "express";

export interface ServiceResult {
  success: boolean;
  message: string;
  statusCode: number;
  data?: any | undefined;
  errors?: any | undefined;
}

export const successResponse = (
  statusCode: number,
  message: string,
  data?: any,
): ServiceResult => ({
  success: true,
  message,
  statusCode,
  data,
});

export const errorResponse = (
  statusCode: number,
  message: string,
  errors?: any,
): ServiceResult => ({
  success: false,
  message,
  statusCode,
  errors,
});
