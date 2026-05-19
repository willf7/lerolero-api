import fastifyCookie from "@fastify/cookie";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import { env } from "../../shared/config/env";

async function cookiePlugin(fastify: FastifyInstance) {
	fastify.register(fastifyCookie, {
		secret: env.COOKIE_SECRET,
	});
}

export default fp(cookiePlugin);
