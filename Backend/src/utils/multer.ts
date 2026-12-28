import { type Request } from "express";
import multer, { type FileFilterCallback } from "multer";

const storage = multer.memoryStorage();

const allowedMimes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
]);
const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  if (allowedMimes.has(file.mimetype)) {
    cb(null, true); // Accept file
  } else {
    cb(new Error("Unsupported file type")); // Reject with error
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 10, // 10 MB
  },
  fileFilter,
});

export default upload;
