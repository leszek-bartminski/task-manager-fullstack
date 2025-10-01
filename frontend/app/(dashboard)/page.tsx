import Card from "@/components/ui/Card";
import ProjectForm from "@/components/forms/ProjectForm";
import TaskForm from "@/components/forms/TaskForm";
import ProjectList from "@/components/lists/ProjectList";
import TaskList from "@/components/lists/TaskList";

export default function Dashboard() {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <div className="h1 mb-4">Projects</div>
          <ProjectList />
        </Card>
        <Card>
          <div className="h1 mb-4">Tasks</div>
          <TaskList />
        </Card>
      </div>
      <div className="space-y-6">
        <Card>
          <div className="h1 mb-4">New Project</div>
          <ProjectForm />
        </Card>
        <Card>
          <div className="h1 mb-4">New Task</div>
          <TaskForm />
        </Card>
      </div>
    </div>
  );
}
