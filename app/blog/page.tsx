import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { getAllBlogPosts } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Legal insights from Hollis & Meridian LLP on business law, real estate, family law, estate planning, and civil litigation in North Carolina.",
};

function formatDate(dateString?: string) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <Breadcrumbs items={[{ name: "Insights", href: "/blog" }]} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="From the Firm"
            title="Insights"
            description="Plain-language notes on the legal questions our clients ask most often."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between rounded-lg border border-walnut/15 bg-card p-6 transition-colors hover:border-brass/50"
              >
                <div>
                  <time
                    dateTime={post.publishedAt}
                    className="font-mono text-xs uppercase tracking-[0.15em] text-moss"
                  >
                    {formatDate(post.publishedAt)}
                  </time>
                  <h3 className="mt-3 font-heading text-xl font-medium text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-walnut">{post.excerpt}</p>
                </div>
                <span className="mt-6 text-sm font-medium text-brass">
                  Read more &rarr;
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="Have a question this didn't answer?"
        description="These posts cover common patterns — your situation may need a more specific read."
      />
    </>
  );
}
