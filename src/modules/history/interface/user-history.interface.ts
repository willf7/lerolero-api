export interface Talk {
	userPrompt: string;
	assistantResponse: string;
	createdAt: string;
}

export interface Chat {
	chatId: string;
	title: string;
	updatedAt: string;
	talks: Talk[];
}

export interface UserHistory {
	userId: string;
	chats: Record<string, Chat>;
}
