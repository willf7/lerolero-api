import OpenAI from "openai";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GroqProvider implements AiProviderContract {
	private client: OpenAI;

	constructor() {
		const apiKey = process.env.GROQ_API_KEY;

		if (!apiKey) {
			throw new Error("GROQ_API_KEY environment variable is not set");
		}

		this.client = new OpenAI({
			apiKey: apiKey,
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
