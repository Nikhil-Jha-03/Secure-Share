import authRouter from "../../features/auth/auth-route.ts";
import userRouter from "../../features/user/user-route.ts";
import { Router } from "express";
import { isLoggedIn } from "../../middleware/isLoggedin.ts";

const router = Router();

router.use("/auth", authRouter);
router.use("/user", isLoggedIn ,userRouter);


export default router;
