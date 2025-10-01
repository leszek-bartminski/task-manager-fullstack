"use client";
import { useEffect, useMemo, useState } from "react";
import { Tasks, Projects } from "@/lib/api";
import type { Task, Project } from "@/lib/types";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { formatDate, isOverdue, within24h } from "@/lib/utils";

export default function TaskList({ projectId }: { projectId?: string }) {
  const [items, setItems] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Record<string, Project>>({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "completed" | "overdue">("all");

  async function refresh() {
    setLoading(true);
    try {
      const tasks = await Tasks.list({ project_id: projectId });
      setItems(tasks);
      const list = await Projects.list();
      setProjects(Object.fromEntries(list.map(p => [p.id, p])));
    } finally { setLoading(false); }
  }

  async function remove(id: string) { await Tasks.remove(id); refresh(); }
  async function complete(id: string) { await Tasks.complete(id); refresh(); }

  useEffect(() => { refresh(); }, [projectId]);

  const filtered = useMemo(() => {
    switch (filter) {
      case "completed": return items.filter(t => t.completed);
      case "overdue": return items.filter(t => !t.completed && isOverdue(t.deadline));
      default: return items;
    }
  }, [items, filter]);

  if (loading) return <div>Loading tasks…</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="label">Filter:</span>
        <select className="input max-w-[200px]" value={filter} onChange={e => setFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(t => {
          const project = t.project_id ? projects[t.project_id] : null;
          return (
            <Card key={t.id}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="h2">{t.title}</div>
                  {project && <div className="text-sm text-slate-400">Project: {project.title}</div>}
                  <div className="text-sm text-slate-400">Deadline: {formatDate(t.deadline)}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {t.completed && <Badge tone="ok">Completed</Badge>}
                  {!t.completed && isOverdue(t.deadline) && <Badge tone="warn">Overdue</Badge>}
                  <Badge tone="warn">Due &lt; 24h</Badge>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                {!t.completed && <Button onClick={() => complete(t.id)}>Mark complete</Button>}
                <Button className="btn-ghost" onClick={() => remove(t.id)}>Delete</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
