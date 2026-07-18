import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import { firm } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a consultation with Hollis & Meridian LLP in Asheville, North Carolina.",
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Schedule a Consultation"
            description="Tell us a bit about your situation and the right attorney will follow up within one business day."
          />
          <div className="mt-8">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg border border-walnut/15 bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Office
            </p>
            <address className="mt-4 flex flex-col gap-1 not-italic text-walnut">
              <span>{firm.address.streetAddress}</span>
              <span>
                {firm.address.addressLocality}, {firm.address.addressRegion}{" "}
                {firm.address.postalCode}
              </span>
              <a
                href={`tel:${firm.phone}`}
                className="mt-3 transition-colors hover:text-brass"
              >
                {firm.phone}
              </a>
              <a
                href={`mailto:${firm.email}`}
                className="transition-colors hover:text-brass"
              >
                {firm.email}
              </a>
            </address>
          </div>
        </Reveal>
      </section>
    </>
  );
}
