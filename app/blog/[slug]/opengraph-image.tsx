import { ImageResponse } from "next/og";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/mdx";
import { OgTemplate } from "@/components/seo/og-template";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow="Insights"
        title={post?.title ?? "Insights"}
        subtitle={post?.excerpt}
      />
    ),
    { ...size }
  );
}
