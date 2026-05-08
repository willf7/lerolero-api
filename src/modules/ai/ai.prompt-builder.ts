import type { DelusionEnum } from "./enum/delusion.enum";
import type { MoodEnum } from "./enum/mood.enum";
import type { AiRolesEnum } from "./enum/roles.enum";
import type { TextSizeEnum } from "./enum/text-size.enum";
import { DELUSION_INSTRUCTIONS } from "./prompt/delusion.config";
import { MOOD_INSTRUCTIONS } from "./prompt/mood.config";
import { renderPrompt } from "./prompt/prompt.template";
import { ROLE_CONFIGS } from "./prompt/roles.config";
import { SIZE_INSTRUCTIONS } from "./prompt/size.config";

export function buildPrompt(
	message: string,
	size: TextSizeEnum,
	role: AiRolesEnum,
	secondaryRole: AiRolesEnum | null = null,
	delusion: DelusionEnum,
	mood: MoodEnum,
) {
	const roleConfig = ROLE_CONFIGS[role];
	const secondaryRoleConfig = secondaryRole
		? ROLE_CONFIGS[secondaryRole]
		: null;

	return renderPrompt({
		message,
		roleConfig,
		secondaryRoleConfig,
		sizeInstruction: SIZE_INSTRUCTIONS[size],
		delusionInstruction: DELUSION_INSTRUCTIONS[delusion],
		moodInstruction: MOOD_INSTRUCTIONS[mood],
	});
}
