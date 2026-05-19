import { env } from "../shared/config/env";
import app from "./server";

async function start(): Promise<void> {
	try {
		await app.listen({ port: env.APP_PORT, host: "0.0.0.0" });

		console.log(`Server is listening on http://localhost:${env.APP_PORT}`);
	} catch (err) {
		app.log.error(err as Error);
		process.exit(1);
	}
}

start();
