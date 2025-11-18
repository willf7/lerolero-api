import { Router } from "express";
import { validate } from "../../core/middleware/validate-dto";
import { generateLeroLeroHandler } from "./ai.controller";
import { GenerateLeroLeroDto } from "./dto/generate-lero-lero.dto";

const router = Router();

router.post(
	"/lero-lero",
	validate(GenerateLeroLeroDto),
	generateLeroLeroHandler,
);

export default router;
