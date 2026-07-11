import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <Badge>{eyebrow}</Badge>
      <h2 className="script-title text-4xl leading-none text-foreground sm:text-5xl">{title}</h2>
      {description ? <p className="text-sm leading-7 text-muted sm:text-base">{description}</p> : null}
    </div>
  );
}
