import type { Request, Response } from "express";
import { aiService } from "./ai.service";
import type { GenerateLeroLeroInput } from "./dto/generate-lero-lero.dto";

export async function generateLeroLeroHandler(req: Request, res: Response) {
	try {
		const { message } = req.body as GenerateLeroLeroInput;
		const generatedLeroLero = await aiService.generateLeroLero({
			message,
		});
		res.json({ generatedLeroLero });
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : String(error);
		res.status(500).json({ error: "Something went wrong, please try again later.", detail: message });
	}
}
