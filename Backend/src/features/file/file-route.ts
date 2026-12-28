import { Router } from "express";
import { fileController } from "./file-controller.ts";
import multer from "multer";
import upload from "../../utils/multer.ts";


const router = Router();

router.post("/uploadfile", upload.array("file",1),fileController.fileupload);


const fileRouter = router;

export default fileRouter;
