import fastifyRedis from "@fastify/redis";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import { env } from "../../shared/config/env";

async function redisPlugin(fastify: FastifyInstance) {
	await fastify.register(fastifyRedis, {
		host: env.REDIS_HOST,
		password: env.REDIS_PASSWORD,
		port: env.REDIS_PORT,
	});
}

export default fp(redisPlugin);
