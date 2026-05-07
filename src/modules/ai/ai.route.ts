import type { FastifyInstance } from "fastify";
import { handleGenerateLeroLero } from "./ai.controller";
import { generateLeroLeroSchema } from "./schema/generate-lero-lero.schema";

export async function aiRoutes(fastify: FastifyInstance): Promise<void> {
	fastify.post(
		"/lero-lero",
		{
			schema: {
				tags: ["AI"],
				summary: "Gera um texto de lero-lero com salva automático em histórico",
				description:
					"Recebe uma mensagem e um tamanho desejado para devolver uma resposta prolixa gerada pelo modelo. A resposta é salva automaticamente no histórico da conversa.",
				body: generateLeroLeroSchema,
				response: {
					200: {
						type: "object",
						properties: {
							generated: { type: "string", description: "Texto gerado pelo modelo de IA" },
							chatId: { type: "string", format: "uuid", description: "ID da conversa para rastrear o histórico" },
						},
						required: ["generated", "chatId"],
						additionalProperties: false,
					},
				},
			},
		},
		handleGenerateLeroLero,
	);
}
