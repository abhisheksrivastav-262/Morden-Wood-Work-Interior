import { interior } from "@/lib/site-images";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";
import { EnquiryForm, HeroPage } from "@/components/page-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: "Contact Morden Wood Work & Interior",
      },
      {
        name: "description",
        content:
          "Contact Morden Wood Work & Interior for carpentry, woodwork, interior decoration or renovation. Call, WhatsApp or send an enquiry.",
      },
      {
        property: "og:title",
        content: "Contact Morden Wood Work & Interior",
      },
      { property: "og:description", content: "Call or WhatsApp Morden Wood Work & Interior." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroPage
        eyebrow="CONTACT US"
        title="A better space starts with a conversation."
        description="Speak with Morden Wood Work & Interior about carpentry, interiors, renovation and maintenance."
        image={interior.url}
        imageAlt="Light-filled contemporary interior in warm natural tones"
        breadcrumb={[{ label: "Contact" }]}
      />
      <section className="section-pad bg-warm">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-gold-strong">
              MORDEN WOOD WORK &amp; INTERIOR
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight">
              Morden Wood Work &amp; Interior
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Premium Wood Work &amp; Interior Solutions for a Modern Lifestyle.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="tel:7977788951"
                className="inline-flex h-11 items-center gap-2 bg-primary px-5 text-xs font-bold tracking-wide text-primary-foreground"
              >
                <Phone aria-hidden="true" className="size-4" /> CALL NOW
              </a>
              <a
                href={createWhatsAppUrl(
                  "Hello Morden Wood Work & Interior, I would like to discuss a project.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-foreground/30 px-5 text-xs font-bold tracking-wide"
              >
                WHATSAPP <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div className="mt-8 border-t border-border pt-6">
              <p className="mb-2 text-xs font-bold tracking-[0.16em] text-gold-strong">
                CONTACT NUMBERS
              </p>
              <a className="block text-sm font-semibold hover:text-gold-strong" href="tel:7977788951">
                7977788951
              </a>
              <a
                className="mt-1.5 block text-sm font-semibold hover:text-gold-strong"
                href="tel:9653128416"
              >
                9653128416
              </a>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
