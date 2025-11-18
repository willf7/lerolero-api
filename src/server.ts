import type { Application, Request, Response } from "express";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import routes from "./core/routes/index";

const app: Application = express();
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 100,
	message: "Too many requests from this IP, please try again after 15 minutes",
});

app.use(express.json());
app.use(helmet());
app.use(limiter);

app.get("/ping", (_req: Request, res: Response) => {
	res.send("Pong!");
});

app.use("/v1", routes)

export default app;
