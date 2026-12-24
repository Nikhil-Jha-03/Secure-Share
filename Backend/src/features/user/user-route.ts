import { Router } from "express";
import userController from "./user-controller.ts";

const router = Router();

router.get("/me", userController.me);
router.get("/:id", userController.getById);
router.put("/updateme", userController.updateProfile);

const userRouter = router;

export default userRouter;
