"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * The firm's signature visual device: a brass hairline that draws left-to-right
 * when the heading scrolls into view. Kept to this one component so it stays
 * a deliberate accent rather than a scattered effect.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow ? (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-moss">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-balance font-heading text-3xl font-medium text-ink sm:text-4xl">
        {title}
      </h2>
      <motion.div
        className="hairline"
        style={{
          width: align === "center" ? "5rem" : "6rem",
          transformOrigin: align === "center" ? "center" : "left",
        }}
        initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      {description ? (
        <p className="max-w-2xl text-balance text-walnut">{description}</p>
      ) : null}
    </div>
  );
}
