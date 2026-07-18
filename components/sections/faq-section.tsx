import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { FaqPageJsonLd } from "@/components/seo/json-ld";
import type { FaqItem } from "@/lib/mdx";

export function FaqSection({ faqItems }: { faqItems: FaqItem[] }) {
  if (faqItems.length === 0) return null;

  return (
    <section className="border-t border-walnut/10 bg-card">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mt-8">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="font-heading text-base text-ink">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-walnut">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <FaqPageJsonLd faqItems={faqItems} />
    </section>
  );
}
