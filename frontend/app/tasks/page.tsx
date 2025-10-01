import Card from "@/components/ui/Card";
import TaskForm from "@/components/forms/TaskForm";
import TaskList from "@/components/lists/TaskList";

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="h1 mb-4">All Tasks</div>
        <TaskList />
      </Card>
      <Card>
        <div className="h1 mb-4">Create Task</div>
        <TaskForm />
      </Card>
    </div>
  );
}
