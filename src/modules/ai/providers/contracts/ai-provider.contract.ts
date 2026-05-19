export interface AiProviderContract {
	generate(prompt: string): Promise<string>;
}
