import authRouter from "../../features/auth/auth-route.ts";
import userRouter from "../../features/user/user-route.ts";
import { Router } from "express";
import { isLoggedIn } from "../../middleware/isLoggedin.ts";
import fileRouter from "../../features/file/file-route.ts";

const router = Router();

router.use("/auth", authRouter);
router.use("/user", isLoggedIn ,userRouter);
router.use("/file", isLoggedIn ,fileRouter);


export default router;
