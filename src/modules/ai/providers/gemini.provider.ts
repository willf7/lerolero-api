import { GoogleGenAI } from "@google/genai";
import { env } from "../../../shared/config/env";
import type { AiProviderContract } from "./contracts/ai-provider.contract";

export class GeminiProvider implements AiProviderContract {
	private client: GoogleGenAI;

	constructor() {
		this.client = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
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
