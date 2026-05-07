import OpenAI from "openai";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GroqProvider implements AiProviderContract {
	private client: OpenAI;

	constructor() {
		const apiKey = process.env.CHATGPT_API_KEY;

		if (!apiKey) {
			throw new Error("CHATGPT_API_KEY environment variable is not set");
		}

		this.client = new OpenAI({
			apiKey,
		});
	}

	async generate(prompt: string): Promise<string> {
		const response = await this.client.responses.create({
			model: "gpt-5-mini-2025-08-07",
			input: prompt,
		});

		return response.output_text ?? "";
	}
}
