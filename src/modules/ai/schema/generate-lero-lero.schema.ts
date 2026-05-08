import { DelusionEnum } from "../enum/delusion.enum";
import { MoodEnum } from "../enum/mood.enum";
import { ProvidersEnum } from "../enum/providers.enum";
import { AiRolesEnum } from "../enum/roles.enum";
import { TextSizeEnum } from "../enum/text-size.enum";

export const generateLeroLeroSchema = {
	type: "object" as const,
	properties: {
		message: {
			type: "string",
			minLength: 10,
			default: "Fale algo para gerar um lero-lero...",
		},
		chatId: {
			type: "string",
			format: "uuid",
			description:
				"ID da conversa. Se não fornecido, um novo será criado automaticamente.",
		},
		textSize: {
			type: "string",
			enum: Object.values(TextSizeEnum),
			default: TextSizeEnum.MEDIUM,
		},
		aiProvider: {
			type: "string",
			enum: Object.values(ProvidersEnum),
			default: ProvidersEnum.GEMINI,
		},
		role: {
			type: "string",
			enum: Object.values(AiRolesEnum),
			default: AiRolesEnum.FAKE_SPECIALIST,
		},
		secondaryRole: {
			type: ["string", "null"],
			enum: [...Object.values(AiRolesEnum), null],
			default: null,
		},
		delusion: {
			type: "string",
			enum: Object.values(DelusionEnum),
			default: DelusionEnum.MEDIUM,
		},
		mood: {
			type: "string",
			enum: Object.values(MoodEnum),
			default: MoodEnum.NEUTRAL,
		},
	},
	required: ["message"],
	additionalProperties: false,
} as const;
