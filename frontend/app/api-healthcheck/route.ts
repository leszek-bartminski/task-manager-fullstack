import { API_BASE } from "@/lib/utils";

export async function GET() {
  const ok = await fetch(`${API_BASE}/projects`, { cache: "no-store" })
    .then(r => r.ok)
    .catch(() => false);
  return new Response(JSON.stringify({ backendReachable: ok }), { headers: { "Content-Type": "application/json" } });
}
