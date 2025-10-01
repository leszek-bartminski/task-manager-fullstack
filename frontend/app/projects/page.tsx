import Card from "@/components/ui/Card";
import ProjectForm from "@/components/forms/ProjectForm";
import ProjectList from "@/components/lists/ProjectList";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="h1 mb-4">Projects</div>
        <ProjectList />
      </Card>
      <Card>
        <div className="h1 mb-4">Create Project</div>
        <ProjectForm />
      </Card>
    </div>
  );
}
