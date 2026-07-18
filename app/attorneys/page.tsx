import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { AttorneyAvatar } from "@/components/sections/attorney-avatar";
import { CtaBand } from "@/components/sections/cta-band";
import { attorneys } from "@/lib/data/attorneys";

export const metadata: Metadata = {
  title: "Attorneys",
  description:
    "Meet the attorneys of Hollis & Meridian LLP — business, real estate, family law, and estate planning counsel in Asheville, NC.",
};

export default function AttorneysPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Attorneys", href: "/attorneys" }]} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Meet the Firm"
            title="Attorneys"
            description="Three generations of practice, still practiced by people who plan to stay."
          />
        </Reveal>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {attorneys.map((attorney, index) => (
            <Reveal key={attorney.slug} delay={index * 0.05}>
              <Link
                href={`/attorneys/${attorney.slug}`}
                className="group flex gap-5 rounded-lg border border-walnut/15 bg-card p-6 transition-colors hover:border-brass/50"
              >
                <AttorneyAvatar name={attorney.name} className="w-24 shrink-0" />
                <div>
                  <h3 className="font-heading text-xl font-medium text-ink">
                    {attorney.name}
                  </h3>
                  <p className="mt-1 text-sm text-brass">{attorney.title}</p>
                  <p className="mt-3 text-sm text-walnut">{attorney.bio}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="Ready to talk with one of our attorneys?"
        description="Every consultation starts with a straightforward conversation about your situation."
      />
    </>
  );
}
