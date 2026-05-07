import type { KeyValueRepository } from "../../infra/repository/interface/key-value.repository";
import type { GuestSession } from "./interface/guest-session.interface";

export class GuestSessionService {
	constructor(private readonly repository: KeyValueRepository<GuestSession>) {}

	private readonly TTL_7_DAYS = 7 * 24 * 60 * 60;

	public async createSession() {
		try {
			const newSessionId = crypto.randomUUID();

			await this.repository.save(
				newSessionId,
				{
					id: newSessionId,
					createdAt: new Date().toISOString(),
				},
				this.TTL_7_DAYS,
			);

			return newSessionId;
		} catch (error) {
			console.error("Error creating session:", error);
			throw new Error("Failed to create session");
		}
	}

	public async getSessionById(sessionId: string) {
		try {
			const session = await this.repository.findById(sessionId);

			if (!session) {
				throw new Error("Session not found");
			}

			return session;
		} catch (error) {
			console.error("Error retrieving session:", error);
			throw new Error("Failed to retrieve session");
		}
	}
}
