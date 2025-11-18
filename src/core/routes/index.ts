import { Router } from "express";
import aiRouter from "./../../modules/ai/ai.routes";

const router = Router();

router.use("/ai", aiRouter);

export default router;
