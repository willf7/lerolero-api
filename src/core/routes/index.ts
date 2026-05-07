import type { FastifyInstance } from "fastify";
import { aiRoutes } from "../../modules/ai/ai.route";
import { userHistoryRoute } from "../../modules/history/user-history.route";

export default async function routes(fastify: FastifyInstance): Promise<void> {
	fastify.register(aiRoutes, { prefix: "/ai" });
	fastify.register(userHistoryRoute);
}
