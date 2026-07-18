import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { AttorneyAvatar } from "@/components/sections/attorney-avatar";
import { AttorneyJsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { attorneys, getAttorneyBySlug } from "@/lib/data/attorneys";
import { getAllPracticeAreas } from "@/lib/mdx";
import { SITE_URL } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return attorneys.map((attorney) => ({ slug: attorney.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) return {};

  return {
    title: attorney.name,
    description: attorney.bio,
    alternates: { canonical: `${SITE_URL}/attorneys/${attorney.slug}` },
    openGraph: {
      title: `${attorney.name} - ${attorney.title}`,
      description: attorney.bio,
      url: `${SITE_URL}/attorneys/${attorney.slug}`,
      type: "profile",
    },
  };
}

export default async function AttorneyPage({ params }: PageProps) {
  const { slug } = await params;
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) notFound();

  const practiceAreas = getAllPracticeAreas().filter((area) =>
    attorney.practiceAreaSlugs.includes(area.slug)
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Attorneys", href: "/attorneys" },
          { name: attorney.name, href: `/attorneys/${attorney.slug}` },
        ]}
      />
      <AttorneyJsonLd attorney={attorney} />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row">
            <AttorneyAvatar name={attorney.name} className="w-40 shrink-0" />
            <div>
              <h1 className="font-heading text-3xl font-medium text-ink sm:text-4xl">
                {attorney.name}
              </h1>
              <p className="mt-1 text-brass">{attorney.title}</p>
              <div className="hairline mt-4" style={{ width: "5rem" }} aria-hidden />
              <p className="mt-5 max-w-2xl text-walnut">{attorney.bio}</p>
              <ul className="mt-5 flex flex-col gap-1 font-mono text-sm text-walnut">
                {attorney.credentials.map((credential) => (
                  <li key={credential}>{credential}</li>
                ))}
              </ul>
              {practiceAreas.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {practiceAreas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/practice-areas/${area.slug}`}
                      className="rounded-full border border-brass/40 px-3 py-1 text-xs text-brass transition-colors hover:bg-brass/10"
                    >
                      {area.title}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand
        title={`Schedule time with ${attorney.name.split(" ")[0]}`}
        description="Tell us about your situation and we'll set up a consultation."
      />
    </>
  );
}
