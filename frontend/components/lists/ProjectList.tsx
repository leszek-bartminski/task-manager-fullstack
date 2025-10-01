"use client";
import { useEffect, useState } from "react";
import { Projects } from "@/lib/api";
import type { Project } from "@/lib/types";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function ProjectList() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    try { setItems(await Projects.list()); } finally { setLoading(false); }
  }

  async function remove(id: string) {
    await Projects.remove(id);
    refresh();
  }

  useEffect(() => { refresh(); }, []);

  if (loading) return <div>Loading projects…</div>;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(p => (
        <Card key={p.id}>
          <div className="flex items-start justify-between">
            <div>
              <div className="h2">{p.title}</div>
              <div className="text-sm text-slate-400">Deadline: {formatDate(p.deadline)}</div>
            </div>
            {p.completed ? <Badge tone="ok">Completed</Badge> : <Badge>Open</Badge>}
          </div>
          <div className="mt-4 flex gap-2">
            <Link className="btn" href={`/projects/${p.id}`}>Open</Link>
            <Button className="btn-ghost" onClick={() => remove(p.id)}>Delete</Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
