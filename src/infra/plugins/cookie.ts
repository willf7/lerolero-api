import fastifyCookie from "@fastify/cookie";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";

async function cookiePlugin(fastify: FastifyInstance) {
	fastify.register(fastifyCookie, {
		secret: "teste",
	});
}

export default fp(cookiePlugin);
