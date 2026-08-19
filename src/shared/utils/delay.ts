// 本番のネットワーク待ち時間を疑似再現し、Loading状態のUI確認を可能にするための遅延。
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function mockNetworkDelay(): Promise<void> {
  const minMs = 300;
  const maxMs = 600;
  const randomMs = Math.floor(Math.random() * (maxMs - minMs)) + minMs;
  return delay(randomMs);
}
