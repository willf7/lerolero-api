import { z } from "zod";

export const AppendTalkDto = z.object({
	userPrompt: z.string().min(1, "User prompt is required"),
	assistantResponse: z.string().min(1, "Assistant response is required"),
});

export type AppendTalkInput = z.infer<typeof AppendTalkDto>;
