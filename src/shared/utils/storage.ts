// Mock RepositoryがlocalStorageへ直接依存しないよう、アクセスをこのAdapterへ隠蔽する。
// React ComponentからlocalStorageを直接触らないというSKILL.mdのルールを、
// Repository実装側でも同じ境界で守るため。
export type StorageAdapter = {
  read<T>(key: string): T | undefined;
  write<T>(key: string, value: T): void;
  remove(key: string): void;
};

function readFromLocalStorage<T>(key: string): T | undefined {
  const raw = window.localStorage.getItem(key);
  if (raw === null) {
    return undefined;
  }
  return JSON.parse(raw) as T;
}

function writeToLocalStorage<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export const localStorageAdapter: StorageAdapter = {
  read: readFromLocalStorage,
  write: writeToLocalStorage,
  remove: (key) => window.localStorage.removeItem(key),
};
