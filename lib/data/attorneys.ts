export type Attorney = {
  slug: string;
  name: string;
  title: string;
  practiceAreaSlugs: string[];
  bio: string;
  credentials: string[];
  headshotAlt: string;
};

export const attorneys: Attorney[] = [
  {
    slug: "margaret-hollis",
    name: "Margaret Hollis",
    title: "Founding Partner",
    practiceAreaSlugs: ["business-commercial-law"],
    bio: "Practicing since 1994, Margaret founded the firm on a simple premise: clients remember how they were treated more than how a case was won. She leads the firm's business and commercial practice and has argued before the NC Court of Appeals.",
    credentials: [
      "J.D., Wake Forest University School of Law",
      "Bar admitted 1994",
    ],
    headshotAlt: "Portrait of Margaret Hollis, Founding Partner",
  },
  {
    slug: "david-meridian",
    name: "David Meridian",
    title: "Founding Partner",
    practiceAreaSlugs: ["real-estate-property-law"],
    bio: "David built the firm's real estate and property practice from a single title dispute in 1996 into one of the region's most trusted resources for rural land law. He still walks property lines himself before taking a case.",
    credentials: ["J.D., UNC School of Law", "Bar admitted 1993"],
    headshotAlt: "Portrait of David Meridian, Founding Partner",
  },
  {
    slug: "priya-anand",
    name: "Priya Anand",
    title: "Partner, Family Law",
    practiceAreaSlugs: ["family-law"],
    bio: "Priya joined the firm in 2011 and now leads family law. Trained as a mediator before she was a litigator, she brings a resolution-first approach to custody and divorce work.",
    credentials: [
      "J.D., Duke University School of Law",
      "Bar admitted 2010",
      "Certified Family Financial Mediator",
    ],
    headshotAlt: "Portrait of Priya Anand, Partner, Family Law",
  },
  {
    slug: "thomas-okafor",
    name: "Thomas Okafor",
    title: "Associate, Estate Planning & Litigation",
    practiceAreaSlugs: ["estate-planning-probate", "civil-litigation"],
    bio: "Thomas joined in 2019 and splits his practice between estate planning and civil litigation, giving clients continuity from the planning stage through any dispute that follows.",
    credentials: [
      "J.D., Wake Forest University School of Law",
      "Bar admitted 2019",
    ],
    headshotAlt: "Portrait of Thomas Okafor, Associate",
  },
];

export function getAttorneyBySlug(slug: string) {
  return attorneys.find((a) => a.slug === slug);
}

export function getAttorneysForPracticeArea(practiceAreaSlug: string) {
  return attorneys.filter((a) =>
    a.practiceAreaSlugs.includes(practiceAreaSlug)
  );
}
