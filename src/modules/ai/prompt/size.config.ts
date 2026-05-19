import { TextSizeEnum } from "../enum/text-size.enum";

export const SIZE_INSTRUCTIONS: Record<TextSizeEnum, string> = {
	[TextSizeEnum.SHORT]: "2 parágrafos moderadamente prolixos.",
	[TextSizeEnum.MEDIUM]: "3 parágrafos longos e densos.",
	[TextSizeEnum.LONG]: "4 parágrafos extremamente prolixos e elaborados.",
};
