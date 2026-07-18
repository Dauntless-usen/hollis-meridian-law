import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { MdxContent } from "@/components/mdx/mdx-content";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import {
  getAllPracticeAreas,
  getPracticeAreaBySlug,
} from "@/lib/mdx";
import { getAttorneysForPracticeArea } from "@/lib/data/attorneys";
import { getCaseResultsForPracticeArea } from "@/lib/data/case-results";
import { SITE_URL } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPracticeAreas().map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.title,
    description: area.excerpt,
    alternates: { canonical: `${SITE_URL}/practice-areas/${area.slug}` },
    openGraph: {
      title: area.title,
      description: area.excerpt,
      url: `${SITE_URL}/practice-areas/${area.slug}`,
      type: "article",
    },
  };
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();

  const attorneys = getAttorneysForPracticeArea(area.slug);
  const results = getCaseResultsForPracticeArea(area.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Practice Areas", href: "/practice-areas" },
          { name: area.title, href: `/practice-areas/${area.slug}` },
        ]}
      />

      <section className="border-b border-walnut/10 bg-parchment">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <h1 className="text-balance font-heading text-4xl font-medium text-ink sm:text-5xl">
              {area.title}
            </h1>
            <div
              className="hairline mt-6"
              style={{ width: "6rem" }}
              aria-hidden
            />
            <p className="mt-6 text-balance text-lg text-walnut">
              {area.excerpt}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <MdxContent source={area.content} />
        </Reveal>
      </section>

      {attorneys.length > 0 ? (
        <section className="border-t border-walnut/10 bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Who Handles This" title="Attorneys" />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {attorneys.map((attorney, index) => (
                <Reveal key={attorney.slug} delay={index * 0.05}>
                  <Link
                    href={`/attorneys/${attorney.slug}`}
                    className="group flex h-full flex-col rounded-lg border border-walnut/15 bg-background p-6 transition-colors hover:border-brass/50"
                  >
                    <h3 className="font-heading text-lg font-medium text-ink">
                      {attorney.name}
                    </h3>
                    <p className="mt-1 text-sm text-brass">{attorney.title}</p>
                    <p className="mt-3 text-sm text-walnut">
                      {attorney.bio.slice(0, 140)}&hellip;
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {results.length > 0 ? (
        <section className="border-t border-walnut/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Track Record" title="Related Case Results" />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {results.map((result, index) => (
                <Reveal key={result.slug} delay={index * 0.05}>
                  <div className="h-full rounded-lg border border-walnut/15 bg-card p-6">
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
          </div>
        </section>
      ) : null}

      <FaqSection faqItems={area.faqItems ?? []} />

      <CtaBand
        title={`Have a question about ${area.title.toLowerCase()}?`}
        description="Reach out for a consultation - we'll tell you plainly what your options are."
      />
    </>
  );
}
