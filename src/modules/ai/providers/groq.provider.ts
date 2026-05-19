import OpenAI from "openai";
import { env } from "../../../shared/config/env";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GroqProvider implements AiProviderContract {
	private client: OpenAI;

	constructor() {
		this.client = new OpenAI({
			apiKey: env.GROQ_API_KEY,
			baseURL: "https://api.groq.com/openai/v1",
		});
	}

	async generate(prompt: string): Promise<string> {
		const response = await this.client.responses.create({
			model: "llama-3.1-8b-instant",
			input: prompt,
		});

		return response.output_text ?? "";
	}
}
