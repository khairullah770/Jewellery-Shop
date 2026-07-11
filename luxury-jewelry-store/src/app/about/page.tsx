import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Luxury jewelry shaped around ritual and feeling"
          description="Jewel Store is designed like a premium boutique: warm white space, gold accents, and a collection structure that feels calm and confident."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["Heritage", "Hand-finished detail and an editorial product narrative."],
            ["Craft", "Material-led storytelling across every product page."],
            ["Service", "A polished admin workflow for private collection management."],
          ].map(([title, description]) => (
            <Card key={title} className="space-y-3 p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-sm leading-7 text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
