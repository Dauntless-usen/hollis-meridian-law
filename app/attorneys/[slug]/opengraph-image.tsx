import { ImageResponse } from "next/og";
import { attorneys, getAttorneyBySlug } from "@/lib/data/attorneys";
import { OgTemplate } from "@/components/seo/og-template";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return attorneys.map((attorney) => ({ slug: attorney.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const attorney = getAttorneyBySlug(slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow="Attorney"
        title={attorney?.name ?? "Attorneys"}
        subtitle={attorney?.title}
      />
    ),
    { ...size }
  );
}
