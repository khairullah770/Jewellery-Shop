import { Card } from "@/components/ui/card";

export function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <Card className="space-y-2 p-5">
      <p className="text-xs uppercase tracking-[0.25em] text-muted">{title}</p>
      <div className="text-3xl font-semibold">{value}</div>
      <p className="text-sm text-muted">{description}</p>
    </Card>
  );
}
