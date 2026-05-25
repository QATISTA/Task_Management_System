function resolveApiBase(): string {
  const configuredBase = import.meta.env.VITE_API_URL?.trim();
  if (configuredBase) {
    return configuredBase.replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined') {
    const { hostname, origin, port } = window.location;

    // Vite dev already proxies relative API calls to the backend.
    if (port === '5173') {
      return '';
    }

    // If the built frontend is served locally from a different port,
    // call the API directly instead of relying on a missing proxy layer.
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:5000';
    }

    return origin;
  }

  return '';
}

const API_BASE = resolveApiBase();

const TOKEN_KEY = 'teamflow_token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;

  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error(
      API_BASE
        ? `Unable to reach the API at ${API_BASE}. Make sure the backend is running and accessible.`
        : 'Unable to reach the API. Make sure the backend is running on http://localhost:5000.',
    );
  }

  if (res.status === 401) {
    clearToken();
    localStorage.removeItem('teamflow_user');
    if (!window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/signup')) {
      window.location.href = '/login';
    }
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error((data as { message?: string }).message || `Request failed (${res.status})`);
  }

  return data as T;
}
