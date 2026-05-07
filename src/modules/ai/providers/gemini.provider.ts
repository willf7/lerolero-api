import { GoogleGenAI } from "@google/genai";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GeminiProvider implements AiProviderContract {
	private client: GoogleGenAI;

	constructor() {
		const apiKey = process.env.GEMINI_API_KEY;

		if (!apiKey) {
			throw new Error("GEMINI_API_KEY environment variable is not set");
		}

		this.client = new GoogleGenAI({ apiKey });
	}

	async generate(prompt: string): Promise<string> {
		const resp = await this.client.models.generateContent({
			model: "gemini-2.5-flash",
			contents: [
				{
					role: "user",
					parts: [{ text: prompt }],
				},
			],
		});

		return resp.text ?? "";
	}
}
