import type { StoragePort } from "../ports/storage";

export class MemoryStorage implements StoragePort {
  private store: Map<string, unknown> = new Map();

  async get<T>(key: string): Promise<T | null> {
    if (!this.store.has(key)) {
      return null;
    }
    return this.store.get(key) as T;
  }

  async set<T>(key: string, value: T): Promise<void> {
    this.store.set(key, value);
  }

  async list<T>(prefix: string): Promise<T[]> {
    const results: T[] = [];

    for (const [key, value] of this.store.entries()) {
      if (key.startsWith(prefix)) {
        results.push(value as T);
      }
    }

    return results;
  }

  // helper khusus test (opsional)
  clear() {
    this.store.clear();
  }
}
