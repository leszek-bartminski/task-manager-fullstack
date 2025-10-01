export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}

export function isOverdue(iso: string) {
  return new Date(iso).getTime() < Date.now();
}

export function within24h(iso: string) {
  const delta = new Date(iso).getTime() - Date.now();
  return delta > 0 && delta <= 24 * 60 * 60 * 1000;
}

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
