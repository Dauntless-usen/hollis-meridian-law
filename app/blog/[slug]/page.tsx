import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import readingTime from "reading-time";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { MdxContent } from "@/components/mdx/mdx-content";
import { CtaBand } from "@/components/sections/cta-band";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  getPracticeAreaBySlug,
} from "@/lib/mdx";
import { SITE_URL } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

function formatDate(dateString?: string) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPracticeArea = post.practiceAreaSlug
    ? getPracticeAreaBySlug(post.practiceAreaSlug)
    : undefined;
  const stats = readingTime(post.content);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Insights", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <section className="border-b border-walnut/10 bg-parchment">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-moss">
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
              <span aria-hidden>&middot;</span>
              <span>{stats.text}</span>
            </div>
            <h1 className="mt-4 text-balance font-heading text-4xl font-medium text-ink sm:text-5xl">
              {post.title}
            </h1>
            <div className="hairline mt-6" style={{ width: "6rem" }} aria-hidden />
            {relatedPracticeArea ? (
              <Link
                href={`/practice-areas/${relatedPracticeArea.slug}`}
                className="mt-6 inline-block rounded-full border border-brass/40 px-3 py-1 text-xs text-brass transition-colors hover:bg-brass/10"
              >
                {relatedPracticeArea.title}
              </Link>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <MdxContent source={post.content} />
        </Reveal>
      </section>

      <CtaBand
        title="Have a question about your own situation?"
        description="Every case is different — talk to us about the specifics."
      />
    </>
  );
}
