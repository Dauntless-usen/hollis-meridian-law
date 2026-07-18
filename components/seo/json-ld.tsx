import { firm, SITE_URL } from "@/lib/site-config";
import type { Attorney } from "@/lib/data/attorneys";
import type { FaqItem } from "@/lib/mdx";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LegalServiceJsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "LegalService",
        name: firm.name,
        description: firm.description,
        url: SITE_URL,
        telephone: firm.phone,
        email: firm.email,
        address: {
          "@type": "PostalAddress",
          ...firm.address,
        },
        areaServed: "North Carolina",
        priceRange: "$$",
      }}
    />
  );
}

export function AttorneyJsonLd({ attorney }: { attorney: Attorney }) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "Attorney",
        name: attorney.name,
        jobTitle: attorney.title,
        description: attorney.bio,
        url: `${SITE_URL}/attorneys/${attorney.slug}`,
        worksFor: {
          "@type": "LegalService",
          name: firm.name,
        },
      }}
    />
  );
}

export function FaqPageJsonLd({ faqItems }: { faqItems: FaqItem[] }) {
  if (faqItems.length === 0) return null;

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}

export type BreadcrumbEntry = { name: string; href: string };

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbEntry[] }) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${SITE_URL}${item.href}`,
        })),
      }}
    />
  );
}
