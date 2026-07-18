export type CaseResult = {
  slug: string;
  title: string;
  practiceAreaSlug: string;
  year: number;
  summary: string;
};

export const caseResults: CaseResult[] = [
  {
    slug: "manufacturing-breach-of-contract",
    title: "Business dispute, resolved 2024",
    practiceAreaSlug: "business-commercial-law",
    year: 2024,
    summary:
      "Secured summary judgment for a family-owned manufacturing client in a $2.1M breach-of-contract claim, avoiding trial entirely.",
  },
  {
    slug: "farm-boundary-dispute",
    title: "Property title dispute, resolved 2023",
    practiceAreaSlug: "real-estate-property-law",
    year: 2023,
    summary:
      "Cleared a 40-year boundary dispute for a multi-generational farm property through negotiated settlement, preserving the client's full acreage.",
  },
  {
    slug: "high-conflict-custody-mediation",
    title: "Custody case, resolved 2023",
    practiceAreaSlug: "family-law",
    year: 2023,
    summary:
      "Reached a mediated custody agreement in a high-conflict case within 90 days, avoiding a contested trial.",
  },
  {
    slug: "contested-will-defense",
    title: "Estate litigation, resolved 2022",
    practiceAreaSlug: "estate-planning-probate",
    year: 2022,
    summary:
      "Successfully defended a contested will, upholding the decedent's original estate plan against a challenge from extended family.",
  },
];

export function getCaseResultsForPracticeArea(practiceAreaSlug: string) {
  return caseResults.filter((c) => c.practiceAreaSlug === practiceAreaSlug);
}
