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
			description: "ID da conversa. Se não fornecido, um novo será criado automaticamente.",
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
		aiRole: {
			type: "string",
			enum: Object.values(AiRolesEnum),
			default: AiRolesEnum.FAKE_SPECIALIST,
		},
	},
	required: ["message"],
	additionalProperties: false,
} as const;
