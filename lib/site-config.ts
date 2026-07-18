export const SITE_URL = "https://www.hollismeridian.com";

export const firm = {
  name: "Hollis & Meridian LLP",
  tagline: "Counsel with roots.",
  positioning:
    "A mid-sized firm built on the idea that good legal work is patient work — three generations of practice in business, property, and family law.",
  description:
    "Hollis & Meridian LLP is an Asheville, North Carolina law firm practicing business law, real estate law, family law, estate planning, and civil litigation.",
  location: "Asheville, North Carolina",
  address: {
    streetAddress: "128 Patton Avenue, Suite 400",
    addressLocality: "Asheville",
    addressRegion: "NC",
    postalCode: "28801",
    addressCountry: "US",
  },
  phone: "+1-828-555-0142",
  email: "dauntlessusen@gmail.com",
} as const;

export const NAV_LINKS = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/case-results", label: "Case Results" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;
