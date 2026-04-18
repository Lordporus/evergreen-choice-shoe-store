/**
 * Frontend helper — calls our secure Express proxy
 * instead of touching the Gemini API key directly.
 */

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3001';

export async function queryGemini(prompt: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/gemini`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || `Gemini API responded with ${res.status}`);
  }

  const data = await res.json();
  return data.result;
}
