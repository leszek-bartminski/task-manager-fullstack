import Card from "@/components/ui/Card";
import { Tasks } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default async function TaskDetail({ params }: { params: { id: string } }) {
  const t = await Tasks.get(params.id);
  return (
    <Card>
      <div className="h1 mb-2">{t.title}</div>
      <div className="text-sm text-slate-400">Deadline: {formatDate(t.deadline)}</div>
      {t.description && <p className="mt-3 text-slate-200 whitespace-pre-wrap">{t.description}</p>}
    </Card>
  );
}
