export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "";

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit & { token?: string | null } = {}
): Promise<T> {
  if (!API_BASE_URL) {
    // No backend wired in this environment — caller is expected to handle
    // its own fallback. Throw a recognizable error so callers can detect it.
    const err: ApiError = {
      message: "API base URL is not configured.",
      code: "NO_API_BASE_URL"
    };
    throw err;
  }

  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  if (init.token) {
    headers.set("Authorization", `Bearer ${init.token}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers
  });

  const text = await res.text();
  let parsed: unknown = undefined;
  try {
    parsed = text ? JSON.parse(text) : undefined;
  } catch {
    parsed = text;
  }

  if (!res.ok) {
    const message =
      (parsed as { error?: { message?: string }; message?: string })?.error
        ?.message ||
      (parsed as { message?: string })?.message ||
      `Request failed (${res.status})`;
    const err: ApiError = {
      message,
      status: res.status,
      code: (parsed as { error?: { code?: string } })?.error?.code
    };
    throw err;
  }

  return parsed as T;
}
