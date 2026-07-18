import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type CtaBandProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CtaBand({
  title,
  description,
  ctaLabel = "Schedule a Consultation",
  ctaHref = "/contact",
}: CtaBandProps) {
  return (
    <section className="bg-pine text-parchment">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-balance font-heading text-3xl font-medium sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-parchment/80">
            {description}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-brass text-ink hover:bg-brass/85 focus-visible:ring-brass/50"
          >
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
