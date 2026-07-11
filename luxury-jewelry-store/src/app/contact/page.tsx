import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Speak with our concierge team"
          description="Use this page for customer inquiries, private appointments, and premium order requests."
        />

        <Card className="mt-10 grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Send a message</h3>
            <div className="space-y-3">
              <Input placeholder="Your name" />
              <Input placeholder="Email address" type="email" />
              <Textarea placeholder="Tell us what you are looking for" />
              <Button>Submit enquiry</Button>
            </div>
          </div>
          <div className="space-y-4 rounded-[24px] bg-gold-soft p-6">
            <h3 className="text-2xl font-semibold">Visit us</h3>
            <p className="text-sm leading-7 text-muted">
              12 King Street, Mayfair, London
              <br />
              hello@jewelstore.com
              <br />
              +44 (20) 5555 0123
            </p>
          </div>
        </Card>
      </section>
    </PublicShell>
  );
}
