import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ContentEntry } from "@/lib/mdx";

export function PracticeAreaCard({ area }: { area: ContentEntry }) {
  return (
    <Link
      href={`/practice-areas/${area.slug}`}
      className="group flex h-full flex-col justify-between rounded-lg border border-walnut/15 bg-card p-6 transition-colors hover:border-brass/50"
    >
      <div>
        <h3 className="font-heading text-xl font-medium text-ink">
          {area.title}
        </h3>
        <p className="mt-3 text-sm text-walnut">{area.excerpt}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brass">
        Learn more
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
