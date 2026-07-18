import Link from "next/link";
import { NAV_LINKS, firm } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-parchment/10 bg-pine text-parchment/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-xl font-medium text-parchment">
              {firm.name}
            </p>
            <p className="mt-2 max-w-xs text-sm">{firm.tagline}</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Navigate
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-brass"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Visit
            </p>
            <address className="mt-4 flex flex-col gap-1 text-sm not-italic">
              <span>{firm.address.streetAddress}</span>
              <span>
                {firm.address.addressLocality}, {firm.address.addressRegion}{" "}
                {firm.address.postalCode}
              </span>
              <a
                href={`tel:${firm.phone}`}
                className="mt-2 transition-colors hover:text-brass"
              >
                {firm.phone}
              </a>
              <a
                href={`mailto:${firm.email}`}
                className="transition-colors hover:text-brass"
              >
                {firm.email}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-parchment/10 pt-6 text-xs text-parchment/60">
          <p>
            &copy; {year} {firm.name}. All rights reserved. Attorney
            advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
