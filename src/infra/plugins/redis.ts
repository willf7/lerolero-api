import fastifyRedis from "@fastify/redis";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";

async function redisPlugin(fastify: FastifyInstance) {
	await fastify.register(fastifyRedis, {
		host: "redis",
		password: "securitypass333",
		port: 6379,
	});
}

export default fp(redisPlugin);
