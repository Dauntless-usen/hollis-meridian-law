import { ImageResponse } from "next/og";
import { getAllPracticeAreas, getPracticeAreaBySlug } from "@/lib/mdx";
import { OgTemplate } from "@/components/seo/og-template";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPracticeAreas().map((area) => ({ slug: area.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow="Practice Area"
        title={area?.title ?? "Practice Areas"}
        subtitle={area?.excerpt}
      />
    ),
    { ...size }
  );
}
