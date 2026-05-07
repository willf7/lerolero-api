import { z } from "zod";
import { DelusionEnum } from "../enum/delusion.enum";
import { MoodEnum } from "../enum/mood.enum";
import { ProvidersEnum } from "../enum/providers.enum";
import { AiRolesEnum } from "../enum/roles.enum";
import { TextSizeEnum } from "../enum/text-size.enum";

export const GenerateLeroLeroDto = z
	.object({
		message: z.string().min(1, "Message is required"),
		chatId: z
			.uuid({
				version: "v4",
			})
			.optional(),
		textSize: z.enum(TextSizeEnum).default(TextSizeEnum.MEDIUM),
		aiProvider: z.enum(ProvidersEnum).default(ProvidersEnum.GEMINI),
		role: z.enum(AiRolesEnum).default(AiRolesEnum.FAKE_SPECIALIST),
		secondaryRole: z.enum(AiRolesEnum).nullable().default(null),
		delusion: z.enum(DelusionEnum).default(DelusionEnum.MEDIUM),
		mood: z.enum(MoodEnum).default(MoodEnum.NEUTRAL),
	})
	.refine(
		(data) => data.secondaryRole === null || data.secondaryRole !== data.role,
		{
			message: "secondaryRole must be different from role",
			path: ["secondaryRole"],
		},
	);

export type GenerateLeroLeroInput = z.infer<typeof GenerateLeroLeroDto>;
