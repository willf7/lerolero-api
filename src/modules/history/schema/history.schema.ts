export const talkSchema = {
	type: "object",
	properties: {
		userPrompt: { type: "string" },
		assistantResponse: { type: "string" },
	},
	required: ["userPrompt", "assistantResponse"],
	additionalProperties: false,
};

export const talkResponseSchema = {
	201: {
		type: "object",
		properties: { message: { type: "string" } },
		required: ["message"],
		additionalProperties: false,
	},
};

export const chatSchema = {
	type: "object",
	properties: {
		chatId: { type: "string" },
		title: { type: "string" },
		updatedAt: { type: "string", format: "date-time" },
		talks: {
			type: "array",
			items: {
				type: "object",
				properties: {
					userPrompt: { type: "string" },
					assistantResponse: { type: "string" },
					createdAt: { type: "string", format: "date-time" },
				},
				required: ["userPrompt", "assistantResponse", "createdAt"],
			},
		},
	},
	required: ["chatId", "title", "updatedAt", "talks"],
};

export const deleteResponseSchema = {
	200: {
		type: "object",
		properties: { message: { type: "string" } },
		required: ["message"],
		additionalProperties: false,
	},
};
