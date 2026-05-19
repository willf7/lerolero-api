import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "test", "production"])
		.default("development"),
	APP_PORT: z.coerce.number().int().positive().default(3333),
	REDIS_HOST: z.string().min(1, "REDIS_HOST is required").default("localhost"),
	REDIS_PORT: z.coerce.number().int().positive().default(6379),
	REDIS_PASSWORD: z.string().min(1, "REDIS_PASSWORD is required"),
	COOKIE_SECRET: z
		.string()
		.min(32, "COOKIE_SECRET must have at least 32 characters"),
	GEMINI_API_KEY: z.string().min(1, "GEMINI_API_KEY is required"),
	GROQ_API_KEY: z.string().min(1, "GROQ_API_KEY is required"),
	OPENAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
	const errors = parsedEnv.error.issues
		.map((issue) => `${issue.path.join(".")}: ${issue.message}`)
		.join("\n");

	throw new Error(`Invalid environment variables:\n${errors}`);
}

export const env = parsedEnv.data;

export type Env = z.infer<typeof envSchema>;
