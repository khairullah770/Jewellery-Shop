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
          title="Connect with our Afghan Jewellery Experts"
          description="For private consultations, wholesale partnerships, custom orders, and authentic Afghan handmade treasures, our team is here to assist you."
        />

        <Card className="mt-10 grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Send an enquiry</h3>
            <div className="space-y-3">
              <Input placeholder="Your name" />
              <Input placeholder="Email address" type="email" />
              <Input placeholder="WhatsApp number" type="tel" />
              <Textarea placeholder="Tell us about the products you are interested in" />
              <Button>Submit enquiry</Button>
            </div>
          </div>
          <div className="space-y-4 rounded-[24px] bg-gold-soft p-6">
            <h3 className="text-2xl font-semibold">Our Location</h3>
            <p className="text-sm leading-7 text-muted">
              Afghanistan 📍
              <br />
              Authentic Afghan Jewellery &amp; Clothing
              <br />
              Manufacturer &amp; Global Wholesale Supplier
              <br />
              Established Since 1990
              <br />
              <br />
              WhatsApp:
              <br />
              +93 788 158 249
              <br />
              <br />
              Worldwide Shipping 🌍✈️
            </p>
          </div>
        </Card>
      </section>
    </PublicShell>
  );
}
