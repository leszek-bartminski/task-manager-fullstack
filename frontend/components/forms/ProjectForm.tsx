"use client";
import { useState } from "react";
import { Projects } from "@/lib/api";
import type { Project } from "@/lib/types";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ProjectForm({ onCreated }: { onCreated?: (p: Project) => void }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const p = await Projects.create({ title, deadline, completed: false });
      onCreated?.(p);
      setTitle(""); setDeadline("");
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
        <Input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Project title" />
      </div>
      <div>
        <label className="label">Deadline</label>
        <Input required type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
      </div>
      {error && <div className="text-amber-400 text-sm">{error}</div>}
      <Button disabled={loading}>{loading ? "Creating…" : "Create Project"}</Button>
    </form>
  );
}
