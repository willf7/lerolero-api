import type { FastifyRedis } from "@fastify/redis";
import type { KeyValueRepository } from "./interface/key-value.repository";

export class RedisRepository<T> implements KeyValueRepository<T> {
	constructor(
		private readonly redis: FastifyRedis,
		private readonly prefix: string,
	) {}

	async save(id: string, data: T, ttlSeconds: number): Promise<void> {
		const key = `${this.prefix}${id}`;
		await this.redis.set(key, JSON.stringify(data), "EX", ttlSeconds);
	}

	async findById(id: string): Promise<T | null> {
		const key = `${this.prefix}${id}`;

		return this.redis.get(key).then((value) => {
			if (!value) {
				return null;
			}

			return JSON.parse(value) as T;
		});
	}

	async deleteById(id: string): Promise<void> {
		const key = `${this.prefix}${id}`;
		await this.redis.del(key);
	}
}
