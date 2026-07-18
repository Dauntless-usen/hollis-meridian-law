import { z } from "zod";

export const PRACTICE_AREA_OPTIONS = [
  { value: "business-commercial-law", label: "Business & Commercial Law" },
  { value: "real-estate-property-law", label: "Real Estate & Property Law" },
  { value: "family-law", label: "Family Law" },
  { value: "estate-planning-probate", label: "Estate Planning & Probate" },
  { value: "civil-litigation", label: "Civil Litigation" },
  { value: "other", label: "Other / Not Sure" },
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  practiceArea: z.enum(
    PRACTICE_AREA_OPTIONS.map((option) => option.value) as [
      string,
      ...string[],
    ],
    { message: "Please select a practice area." }
  ),
  message: z
    .string()
    .trim()
    .min(20, "Please share a few more details (at least 20 characters)."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
