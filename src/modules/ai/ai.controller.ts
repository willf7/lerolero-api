import type { FastifyReply, FastifyRequest } from "fastify";
import { aiService } from "./ai.service";
import type { GenerateLeroLeroInput } from "./dto/generate-lero-lero.dto";

export async function handleGenerateLeroLero(
	request: FastifyRequest<{ Body: GenerateLeroLeroInput }>,
	reply: FastifyReply,
): Promise<void> {
	const sessionId = request.cookies?.sessionId;

	if (!sessionId) {
		return reply.status(401).send({ message: "Session not found" });
	}

	const chatId = request.body.chatId ?? crypto.randomUUID();

	const generated = await aiService.generateLeroLero(request.body);

	try {
		await request.server.userHistoryService.appendTalk(
			sessionId,
			chatId,
			request.body.message,
			generated,
		);
	} catch (err) {
		request.log.error({ err }, "Failed to append talk to history");
	}

	return reply.send({ generated, chatId });
}
