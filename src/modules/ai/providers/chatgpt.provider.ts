import OpenAI from "openai";
import { env } from "../../../shared/config/env";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GroqProvider implements AiProviderContract {
	private client: OpenAI;

	constructor() {
		this.client = new OpenAI({
			apiKey: env.OPENAI_API_KEY,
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
