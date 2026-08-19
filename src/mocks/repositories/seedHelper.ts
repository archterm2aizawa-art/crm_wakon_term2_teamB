import type { StorageAdapter } from "@/shared/utils/storage";

// 初回アクセス時にStorageへseedし、以降はStorage側の値（編集済みデータ）を正とする。
export function readOrSeed<T>(storage: StorageAdapter, key: string, seedValue: T): T {
  const existing = storage.read<T>(key);
  if (existing !== undefined) {
    return existing;
  }
  storage.write(key, seedValue);
  return seedValue;
}
