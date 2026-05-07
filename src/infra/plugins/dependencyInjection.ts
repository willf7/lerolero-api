import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import { GuestSessionService } from "../../modules/guestSession/guest-session.service";
import type { GuestSession } from "../../modules/guestSession/interface/guest-session.interface";
import type { UserHistory } from "../../modules/history/interface/user-history.interface";
import { UserHistoryService } from "../../modules/history/user-history.service";
import { RedisRepository } from "../repository/redis.repository";

declare module "fastify" {
	interface FastifyInstance {
		guestSessionService: GuestSessionService;
		userHistoryService: UserHistoryService;
	}
}

async function dependencyInjectionPlugin(fastify: FastifyInstance) {
	const guestSessionRepository = new RedisRepository<GuestSession>(
		fastify.redis,
		"guest:sess:",
	);
	const userHistoryRepository = new RedisRepository<UserHistory>(
		fastify.redis,
		"history:user:",
	);

	const guestSessionService = new GuestSessionService(guestSessionRepository);
	const userHistoryService = new UserHistoryService(userHistoryRepository);

	fastify.decorate("guestSessionService", guestSessionService);
	fastify.decorate("userHistoryService", userHistoryService);
}

export default fp(dependencyInjectionPlugin);
