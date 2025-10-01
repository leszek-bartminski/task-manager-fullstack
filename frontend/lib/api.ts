import { API_BASE } from "./utils";
import type { Project, Task, TaskFilters, UUID } from "./types";

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    },
    cache: "no-store"
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

// Projects
export const Projects = {
  list: () => req<Project[]>("/projects"),
  get: (id: UUID) => req<Project>(`/projects/${id}`),
  create: (data: Partial<Project>) => req<Project>("/projects", { method: "POST", body: JSON.stringify(data) }),
  update: (id: UUID, data: Partial<Project>) => req<Project>(`/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id: UUID) => req<void>(`/projects/${id}`, { method: "DELETE" }),
  tasks: (id: UUID) => req<Task[]>(`/projects/${id}/tasks`),
  linkTask: (projectId: UUID, taskId: UUID) => req<void>(`/projects/${projectId}/tasks/${taskId}/link`, { method: "POST" }),
  unlinkTask: (projectId: UUID, taskId: UUID) => req<void>(`/projects/${projectId}/tasks/${taskId}/unlink`, { method: "DELETE" })
};

// Tasks
export const Tasks = {
  list: (filters?: TaskFilters) => {
    const q = new URLSearchParams();
    if (filters?.completed !== undefined) q.set("completed", String(filters.completed));
    if (filters?.overdue !== undefined) q.set("overdue", String(filters.overdue));
    if (filters?.project_id !== undefined && filters?.project_id !== null) q.set("project_id", String(filters.project_id));
    const qs = q.toString();
    return req<Task[]>(`/tasks${qs ? `?${qs}` : ""}`);
  },
  get: (id: UUID) => req<Task>(`/tasks/${id}`),
  create: (data: Partial<Task>) => req<Task>("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id: UUID, data: Partial<Task>) => req<Task>(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id: UUID) => req<void>(`/tasks/${id}`, { method: "DELETE" }),
  complete: (id: UUID) => req<Task>(`/tasks/${id}/complete`, { method: "PATCH" })
};
