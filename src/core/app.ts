import dotenv from "dotenv";
import app from "./server";

dotenv.config();

const PORT = parseInt(process.env.APP_PORT ?? "3333", 10);

async function start(): Promise<void> {
	try {
		await app.listen({ port: PORT, host: "0.0.0.0" });

		console.log(`Server is listening on http://localhost:${PORT}`);
	} catch (err) {
		app.log.error(err as Error);
		process.exit(1);
	}
}

start();
