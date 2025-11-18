import type { NextFunction, Request, Response } from "express";
import { type ZodType, z } from "zod";

export const validate =
	<T extends ZodType>(schema: T) =>
	(req: Request, res: Response, next: NextFunction) => {
		const parsed = schema.safeParse(req.body);
		if (!parsed.success) {
			const flat = z.flattenError(parsed.error);
			return res.status(400).json({ errors: flat });
		}
		req.body = parsed.data as z.output<T>;
		next();
	};
