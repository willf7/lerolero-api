import { buildPrompt } from "./ai.prompt-builder";
import type { GenerateLeroLeroInput } from "./dto/generate-lero-lero.dto";
import { ProvidersEnum } from "./enum/providers.enum";
import type { AiProviderContract } from "./providers/contracts/ai-provider.contract";
import { GeminiProvider } from "./providers/gemini.provider";
import { GroqProvider } from "./providers/groq.provider";

const providerInstances: Partial<Record<ProvidersEnum, AiProviderContract>> =
	{};

const providerStrategies: Partial<
	Record<ProvidersEnum, () => AiProviderContract>
> = {
	[ProvidersEnum.GEMINI]: () => new GeminiProvider(),
	[ProvidersEnum.GROQ]: () => new GroqProvider(),
};

export class AiService {
	public async generateLeroLero(dto: GenerateLeroLeroInput): Promise<string> {
		const prompt = buildPrompt(
			dto.message,
			dto.textSize,
			dto.role,
			dto.secondaryRole,
			dto.delusion,
			dto.mood,
		);

		const provider = this.getProvider(dto.aiProvider);

		return provider.generate(prompt);
	}

	private getProvider(provider: ProvidersEnum): AiProviderContract {
		const existingProvider = providerInstances[provider];

		if (existingProvider) {
			return existingProvider;
		}

		const strategy = providerStrategies[provider];

		if (!strategy) {
			throw new Error(`Unsupported AI provider: ${provider}`);
		}

		const newProvider = strategy();
		providerInstances[provider] = newProvider;

		return newProvider;
	}
}

export const aiService = new AiService();
