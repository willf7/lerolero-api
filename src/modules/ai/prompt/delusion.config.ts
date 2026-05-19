import { DelusionEnum } from "../enum/delusion.enum";

export const DELUSION_INSTRUCTIONS: Record<DelusionEnum, string> = {
	[DelusionEnum.LOW]:
		"Mantenha um mínimo de coerência e evite contradições óbvias.",
	[DelusionEnum.MEDIUM]:
		"Aumente a confiança e a grandiosidade, mesmo que isso leve a contradições e falta de sentido.",
	[DelusionEnum.MAXIMUM]: `- A persona deve lentamente perder contato com a realidade
					- Misture temas não relacionados com extrema confiança.
					- O discurso deve escalar emocionalmente ao longo do texto.`,
};
