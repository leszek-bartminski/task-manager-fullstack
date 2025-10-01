import { ReactNode } from "react";

export default function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "warn" | "ok" }) {
  const map = {
    default: "border-slate-600 text-slate-300",
    warn: "border-amber-500 text-amber-300",
    ok: "border-emerald-500 text-emerald-300"
  } as const;
  return <span className={`badge ${map[tone]}`}>{children}</span>;
}
