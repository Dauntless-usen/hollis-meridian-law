import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { caseResults } from "@/lib/data/case-results";
import { getAllPracticeAreas } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Case Results",
  description:
    "Case results from Hollis & Meridian LLP across business litigation, real estate, family law, and estate litigation matters in North Carolina.",
};

export default function CaseResultsPage() {
  const practiceAreasBySlug = new Map(
    getAllPracticeAreas().map((area) => [area.slug, area.title])
  );

  return (
    <>
      <Breadcrumbs items={[{ name: "Case Results", href: "/case-results" }]} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Track Record"
            title="Case Results"
            description="A sample of matters we've resolved for clients. Every case is different, and past results don't guarantee a similar outcome — but they show how we work."
          />
        </Reveal>
        <div className="mt-10 flex flex-col gap-6">
          {caseResults.map((result, index) => (
            <Reveal key={result.slug} delay={index * 0.05}>
              <div className="flex flex-col gap-3 rounded-lg border border-walnut/15 bg-card p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div>
                  <h3 className="font-heading text-xl font-medium text-ink">
                    {result.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-walnut">{result.summary}</p>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                  <span className="font-mono text-sm text-brass">
                    {result.year}
                  </span>
                  <Link
                    href={`/practice-areas/${result.practiceAreaSlug}`}
                    className="text-xs text-moss underline underline-offset-4 hover:text-brass"
                  >
                    {practiceAreasBySlug.get(result.practiceAreaSlug)}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="Have a similar matter?"
        description="Tell us the details and we'll give you a straightforward read on your options."
      />
    </>
  );
}
