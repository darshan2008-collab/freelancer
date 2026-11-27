/**
 * Frontend API Service Client for DevSphere Backend (`/api/*`)
 * Automatically proxies through Vite `/api` -> `http://localhost:5000`
 */

async function safeFetch<T>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
      ...options,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export const apiClient = {
  health: () => safeFetch<{ ok: boolean }>('/api/health'),
  getServices: () => safeFetch<{ ok: boolean; categories: unknown[] }>('/api/services'),
  getTeam: () => safeFetch<{ ok: boolean; teamMembers: unknown[] }>('/api/team'),
  getTasks: () => safeFetch<{ ok: boolean; teamTasks: unknown[] }>('/api/tasks'),
  getProjects: () => safeFetch<{ ok: boolean; projects: unknown[] }>('/api/projects'),
  getCms: () => safeFetch<{ ok: boolean; siteContent: Record<string, unknown> }>('/api/cms'),
  syncLiveSession: (session: Record<string, unknown>) =>
    safeFetch('/api/live-users', { method: 'POST', body: JSON.stringify(session) }),
  saveCms: (content: Record<string, unknown>) =>
    safeFetch('/api/cms', { method: 'PUT', body: JSON.stringify(content) }),
};
