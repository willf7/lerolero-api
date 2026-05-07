export interface KeyValueRepository<T> {
	save(id: string, data: T, ttlSeconds: number): Promise<void>;
	findById(id: string): Promise<T | null>;
	deleteById(id: string): Promise<void>;
}
