import type { FastifyInstance } from "fastify";
import { chatSchema, deleteResponseSchema } from "./schema/history.schema";
import {
	handleClearHistory,
	handleDeleteChat,
	handleListHistory,
} from "./user-history.controller";

export async function userHistoryRoute(
	fastify: FastifyInstance,
): Promise<void> {
	fastify.get(
		"/history",
		{
			schema: {
				tags: ["History"],
				summary: "Lista o histórico de conversas do usuário (guest)",
				response: {
					200: {
						type: "array",
						items: chatSchema,
					},
				},
			},
		},
		handleListHistory,
	);

	fastify.delete(
		"/history/:chatId",
		{
			schema: {
				tags: ["History"],
				summary: "Deleta uma conversa específica do usuário",
				params: {
					type: "object",
					properties: { chatId: { type: "string" } },
					required: ["chatId"],
				},
				response: deleteResponseSchema,
			},
		},
		handleDeleteChat,
	);

	fastify.delete(
		"/history",
		{
			schema: {
				tags: ["History"],
				summary: "Limpa todo o histórico do usuário",
				response: deleteResponseSchema,
			},
		},
		handleClearHistory,
	);
}
