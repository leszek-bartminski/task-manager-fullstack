import Card from "@/components/ui/Card";
import TaskForm from "@/components/forms/TaskForm";
import TaskList from "@/components/lists/TaskList";
import { Projects } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default async function ProjectDetail({ params }: { params: { id: string } }) {
  const project = await Projects.get(params.id);
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="h1">{project.title}</div>
            <div className="text-sm text-slate-400">Deadline: {formatDate(project.deadline)}</div>
          </div>
          <div className="text-sm text-slate-300">Status: {project.completed ? "Completed" : "Open"}</div>
        </div>
      </Card>
      <Card>
        <div className="h1 mb-4">Tasks in Project</div>
        <TaskList projectId={params.id} />
      </Card>
      <Card>
        <div className="h1 mb-4">Add Task to Project</div>
        <TaskForm />
      </Card>
    </div>
  );
}
