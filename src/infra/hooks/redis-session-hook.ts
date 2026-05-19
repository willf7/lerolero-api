import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";
import { env } from "../../shared/config/env";

async function redisSessionHook(fastify: FastifyInstance) {
	fastify.addHook(
		"onRequest",
		async (req: FastifyRequest, res: FastifyReply) => {
			const sessionId = req.cookies?.sessionId;

			if (!sessionId) {
				const newSessionId = await fastify.guestSessionService.createSession();

				res.setCookie("sessionId", newSessionId, {
					expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
					httpOnly: true,
					secure: env.NODE_ENV === "production",
					sameSite: "lax",
					path: "/",
				});
			}
		},
	);
}

export default fp(redisSessionHook);
