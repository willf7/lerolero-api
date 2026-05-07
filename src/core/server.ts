import fastifyHelmet from "@fastify/helmet";
import fastifyRateLimit from "@fastify/rate-limit";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import fastify, { type FastifyInstance } from "fastify";
import redisSessionHook from "../infra/hooks/redis-session-hook";
import cookiePlugin from "../infra/plugins/cookie";
import dependencyInjectionPlugin from "../infra/plugins/dependencyInjection";
import redisPlugin from "../infra/plugins/redis";
import routes from "./routes/index";

export function createApp(): FastifyInstance {
	const app = fastify({
		logger: true,
	});

	app.register(fastifyHelmet, {
		contentSecurityPolicy: false,
	});

	app.register(fastifyRateLimit, {
		max: 100,
		timeWindow: "10 minutes",
	});

	app.register(fastifySwagger, {
		openapi: {
			info: {
				title: "Lero-Lero API",
				description: "API para gerar textos de lero-lero com IA.",
				version: "1.0.0",
			},
			servers: [
				{
					url: "http://localhost:3333",
					description: "Ambiente local",
				},
				{
					url: "http://172.19.0.3:3333",
					description: "Ambiente local 2 (Docker)",
				},
			],
		},
	});

	app.get("/ping", async () => {
		return { message: "Pong!" };
	});

	app.register(cookiePlugin);
	app.register(redisPlugin);
	app.register(dependencyInjectionPlugin);
	app.register(redisSessionHook);

	app.register(routes, { prefix: "/v1" });

	app.register(fastifySwaggerUi, {
		routePrefix: "/docs",
	});

	return app;
}

export default createApp();
