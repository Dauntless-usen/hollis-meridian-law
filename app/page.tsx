import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PracticeAreaCard } from "@/components/sections/practice-area-card";
import { CtaBand } from "@/components/sections/cta-band";
import { getAllPracticeAreas } from "@/lib/mdx";
import { caseResults } from "@/lib/data/case-results";
import { firm } from "@/lib/site-config";

export default function HomePage() {
  const practiceAreas = getAllPracticeAreas();
  const featuredResults = caseResults.slice(0, 2);

  return (
    <>
      <section className="border-b border-walnut/10 bg-parchment">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8 lg:py-28">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-moss">
              {firm.location}
            </span>
            <h1 className="mt-4 text-balance font-heading text-5xl font-medium leading-[1.05] text-ink sm:text-6xl">
              {firm.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-balance text-lg text-walnut">
              {firm.positioning}
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-brass text-ink hover:bg-brass/85 focus-visible:ring-brass/50"
            >
              <Link href="/contact">
                Schedule a Consultation
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="h-full rounded-lg border border-walnut/15 bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                Three Generations
              </p>
              <p className="mt-4 font-heading text-2xl font-medium text-ink">
                Business, property, and family law counsel built on
                relationships that outlast any single case.
              </p>
              <p className="mt-4 text-sm text-walnut">
                Founded in 1994. Still walking property lines and sitting
                across the table from the people we represent.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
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

      <section className="border-y border-walnut/10 bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Track Record" title="Case Results" />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {featuredResults.map((result, index) => (
              <Reveal key={result.slug} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-walnut/15 bg-background p-6">
                  <span className="font-mono text-sm text-brass">
                    {result.year}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-medium text-ink">
                    {result.title}
                  </h3>
                  <p className="mt-3 text-sm text-walnut">{result.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Button
              asChild
              variant="outline"
              className="mt-8 border-walnut/30 text-ink hover:bg-muted"
            >
              <Link href="/case-results">
                View All Case Results
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-balance font-heading text-2xl font-medium italic text-ink sm:text-3xl">
            &ldquo;They treated our family business dispute like it mattered
            to them, not just like a file on a desk. We never once felt like
            we were bracing for a bill instead of an answer.&rdquo;
          </p>
          <p className="mt-6 font-mono text-sm uppercase tracking-[0.15em] text-moss">
            Business & Commercial Law Client
          </p>
        </Reveal>
      </section>

      <CtaBand
        title="Talk to someone who will still be here in ten years."
        description="Most legal problems get harder the longer they wait. Tell us what's going on and we'll tell you plainly what your options are."
      />
    </>
  );
}
