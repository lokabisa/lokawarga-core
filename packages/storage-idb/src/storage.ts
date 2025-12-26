// packages/storage-idb/src/storage.ts
import { openDB, STORE_NAME } from "./idb";
import type { StoragePort } from "../../core/ports/storage";

export class IndexedDbStorage implements StoragePort {
  async get<T>(key: string): Promise<T | null> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);

      req.onsuccess = () => {
        resolve((req.result ?? null) as T | null);
      };

      req.onerror = () => reject(req.error);
    });
  }

  async set<T>(key: string, value: T): Promise<void> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async delete(key: string): Promise<void> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async list<T>(prefix: string): Promise<T[]> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.openCursor();
      const results: T[] = [];

      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return resolve(results);
        if (typeof cursor.key === "string" && cursor.key.startsWith(prefix)) {
          results.push(cursor.value as T);
        }
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  }
}
