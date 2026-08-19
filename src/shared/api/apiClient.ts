// TODO:
// Productionでは以下のエンドポイントを持つFlask APIへ接続する。
// Demo段階ではRepository実装はすべてMockであり、このクライアントは未使用。
//
// GET    /api/v1/groups
// GET    /api/v1/groups/{groupId}
// GET    /api/v1/guests/{guestId}
// PATCH  /api/v1/guests/{guestId}
// POST   /api/v1/guests/{guestId}/bulk-input
// GET    /api/v1/guests/{guestId}/knowledge
// GET    /api/v1/conversations/{guestId}
// POST   /api/v1/conversations/{guestId}/messages
// POST   /api/v1/knowledge/search
// GET    /api/v1/account/me

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${path}`);
  }

  return response.json() as Promise<T>;
}
