import type { FastifyReply, FastifyRequest } from "fastify";
import type { AppendTalkInput } from "./dto/append-talk.dto";

export async function handleListHistory(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const sessionId = request.cookies?.sessionId;

	if (!sessionId) {
		return reply.status(401).send({ message: "Session not found" });
	}

	const history =
		await request.server.userHistoryService.getUserHistory(sessionId);

	return reply.send(history);
}

export async function handleAppendTalk(
	request: FastifyRequest<{
		Params: { chatId: string };
		Body: AppendTalkInput;
	}>,
	reply: FastifyReply,
) {
	const sessionId = request.cookies?.sessionId;

	if (!sessionId) {
		return reply.status(401).send({ message: "Session not found" });
	}

	const { chatId } = request.params;
	const { userPrompt, assistantResponse } = request.body;

	await request.server.userHistoryService.appendTalk(
		sessionId,
		chatId,
		userPrompt,
		assistantResponse,
	);

	return reply.status(201).send({ message: "Talk appended" });
}

export async function handleDeleteChat(
	request: FastifyRequest<{ Params: { chatId: string } }>,
	reply: FastifyReply,
) {
	const sessionId = request.cookies?.sessionId;

	if (!sessionId) {
		return reply.status(401).send({ message: "Session not found" });
	}

	const { chatId } = request.params;

	await request.server.userHistoryService.deleteChat(sessionId, chatId);

	return reply.send({ message: "Chat deleted" });
}

export async function handleClearHistory(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const sessionId = request.cookies?.sessionId;

	if (!sessionId) {
		return reply.status(401).send({ message: "Session not found" });
	}

	await request.server.userHistoryService.clearHistory(sessionId);

	return reply.send({ message: "History cleared" });
}
