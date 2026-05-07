import type { KeyValueRepository } from "../../infra/repository/interface/key-value.repository";
import type { UserHistory } from "./interface/user-history.interface";

export class UserHistoryService {
	private readonly TTL_7_DAYS = 7 * 24 * 60 * 60;

	constructor(private readonly repository: KeyValueRepository<UserHistory>) {}

	public async appendTalk(
		userId: string,
		chatId: string,
		userPrompt: string,
		assistantResponse: string,
	) {
		let history = await this.repository.findById(userId);

		if (!history) {
			history = { userId, chats: {} };
		}

		if (!history.chats[chatId]) {
			history.chats[chatId] = {
				chatId,
				title: `${userPrompt.substring(0, 30)}...`,
				updatedAt: new Date().toISOString(),
				talks: [],
			};
		}

		history.chats[chatId].talks.push({
			userPrompt,
			assistantResponse,
			createdAt: new Date().toISOString(),
		});

		history.chats[chatId].updatedAt = new Date().toISOString();

		await this.repository.save(userId, history, this.TTL_7_DAYS);
	}

	public async getUserHistory(userId: string) {
		const history = await this.repository.findById(userId);

		if (!history) {
			return [];
		}

		return Object.values(history.chats).sort((a, b) => {
			return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
		});
	}

	public async deleteChat(userId: string, chatId: string) {
		const history = await this.repository.findById(userId);

		if (!history) {
			return;
		}

		if (history.chats[chatId]) {
			delete history.chats[chatId];
		}

		if (Object.keys(history.chats).length === 0) {
			await this.repository.deleteById(userId);
			return;
		}

		await this.repository.save(userId, history, this.TTL_7_DAYS);
	}

	public async clearHistory(userId: string) {
		await this.repository.deleteById(userId);
	}
}
