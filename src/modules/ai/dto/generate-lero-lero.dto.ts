import { z } from "zod";
import { ProvidersEnum } from "../enum/providers.enum";
import { AiRolesEnum } from "../enum/roles.enum";
import { TextSizeEnum } from "../enum/text-size.enum";

export const GenerateLeroLeroDto = z.object({
	message: z.string().min(1, "Message is required"),
	chatId: z
		.uuid({
			version: "v4",
		})
		.optional(),
	textSize: z.enum(TextSizeEnum).default(TextSizeEnum.MEDIUM),
	aiProvider: z.enum(ProvidersEnum).default(ProvidersEnum.GEMINI),
	aiRole: z.enum(AiRolesEnum).default(AiRolesEnum.FAKE_SPECIALIST),
});

export type GenerateLeroLeroInput = z.infer<typeof GenerateLeroLeroDto>;
