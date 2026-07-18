import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { PracticeAreaCard } from "@/components/sections/practice-area-card";
import { CtaBand } from "@/components/sections/cta-band";
import { getAllPracticeAreas } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Business & commercial law, real estate, family law, estate planning & probate, and civil litigation counsel from Hollis & Meridian LLP in Asheville, NC.",
};

export default function PracticeAreasPage() {
  const practiceAreas = getAllPracticeAreas();

  return (
    <>
      <Breadcrumbs items={[{ name: "Practice Areas", href: "/practice-areas" }]} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What We Practice"
            title="Practice Areas"
            description="Five practices, one approach: patient, thorough counsel from people who plan to still be here when the next question comes up."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, index) => (
            <Reveal key={area.slug} delay={index * 0.05}>
              <PracticeAreaCard area={area} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="Not sure which practice area fits your situation?"
        description="Tell us what's going on and we'll point you to the right attorney."
      />
    </>
  );
}
