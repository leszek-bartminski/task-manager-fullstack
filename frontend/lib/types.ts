export type UUID = string;

export interface Project {
  id: UUID;
  title: string;
  deadline: string; // ISO
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: UUID;
  title: string;
  description?: string;
  deadline: string; // ISO
  completed: boolean;
  project_id?: UUID | null;
  created_at: string;
  updated_at: string;
}

export type TaskFilters = {
  completed?: boolean;
  overdue?: boolean;
  project_id?: UUID | null;
};
