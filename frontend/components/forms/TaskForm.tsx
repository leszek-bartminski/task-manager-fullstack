"use client";
import { useState, useEffect } from "react";
import { Projects, Tasks } from "@/lib/api";
import type { Project, Task } from "@/lib/types";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

export default function TaskForm({ onCreated }: { onCreated?: (t: Task) => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [projectId, setProjectId] = useState<string>("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { Projects.list().then(setProjects).catch(() => setProjects([])); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const payload: Partial<Task> = { title, description, deadline, completed: false };
      if (projectId) payload.project_id = projectId;
      const t = await Tasks.create(payload);
      onCreated?.(t);
      setTitle(""); setDescription(""); setDeadline(""); setProjectId("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <div>
        <label className="label">Title</label>
        <Input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" />
      </div>
      <div>
        <label className="label">Description</label>
        <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional details" />
      </div>
      <div>
        <label className="label">Deadline</label>
        <Input required type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
      </div>
      <div>
        <label className="label">Project (optional)</label>
        <Select value={projectId} onChange={e => setProjectId(e.target.value)}>
          <option value="">— None —</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.title}</option>
          ))}
        </Select>
      </div>
      {error && <div className="text-amber-400 text-sm">{error}</div>}
      <Button disabled={loading}>{loading ? "Creating…" : "Create Task"}</Button>
    </form>
  );
}
