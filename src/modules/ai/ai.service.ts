import { GoogleGenAI } from "@google/genai";
import type { GenerateLeroLeroInput } from "./dto/generate-lero-lero.dto";

export const aiService = {
	async generateLeroLero({ message }: GenerateLeroLeroInput) {
		const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
		
		if (!ai) {
			throw new Error("Something went wrong, please try again later.");
		}

        const prompt = `Você é um gerador de lero-lero brasileiro: produza um texto longo, engraçado e aparentemente profundo que, apesar do tom articulado, não traga conteúdo factual verificável nem conclusões concretas sobre: ${message}; priorize prolixidade elegante, redundâncias criativas e rodeios retóricos; use analogias exageradas, jargões pomposos e perguntas retóricas; introduza digressões, paradoxos leves, tautologias e contradições sutis que soem inteligentes; evite números, dados, nomes reais e instruções práticas; não defina nada com precisão e não resolva problema algum; mantenha tom leve e irônico, como quem diz “muito, mas nada”; escreva em português do Brasil, 2 a 4 parágrafos, cada um com 5 a 9 frases, incluindo pelo menos uma frase longa por parágrafo; encerre com uma ‘conclusão’ que reformula o começo sem acrescentar nada.`;
		const resp = await ai.models.generateContent({
			model: "gemini-2.5-flash",
			contents: [
				{
					role: "user",
					parts: [{ text: prompt }],
				},
			],
		});
		
		return resp.text;
	},
};
