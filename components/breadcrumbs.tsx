import * as React from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { BreadcrumbJsonLd, type BreadcrumbEntry } from "@/components/seo/json-ld";

export function Breadcrumbs({ items }: { items: BreadcrumbEntry[] }) {
  const allItems: BreadcrumbEntry[] = [{ name: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border/60 bg-card">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            {allItems.map((item, index) => {
              const isLast = index === allItems.length - 1;
              return (
                <React.Fragment key={item.href}>
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage>{item.name}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link href={item.href}>{item.name}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!isLast ? <BreadcrumbSeparator /> : null}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <BreadcrumbJsonLd items={allItems} />
    </nav>
  );
}
