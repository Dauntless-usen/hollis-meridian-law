import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export type FaqItem = z.infer<typeof faqItemSchema>;

const frontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  publishedAt: z.string().optional(),
  ogImage: z.string().optional(),
  faqItems: z.array(faqItemSchema).optional(),
  practiceAreaSlug: z.string().optional(),
});

export type ContentFrontmatter = z.infer<typeof frontmatterSchema>;

export type ContentEntry = ContentFrontmatter & {
  content: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

function readCollection(collection: "practice-areas" | "blog"): ContentEntry[] {
  const dir = path.join(CONTENT_ROOT, collection);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return files.map((filename) => {
    const raw = fs.readFileSync(path.join(dir, filename), "utf8");
    const { data, content } = matter(raw);
    const frontmatter = frontmatterSchema.parse(data);
    return { ...frontmatter, content };
  });
}

export function getAllPracticeAreas(): ContentEntry[] {
  return readCollection("practice-areas");
}

export function getPracticeAreaBySlug(slug: string): ContentEntry | undefined {
  return getAllPracticeAreas().find((entry) => entry.slug === slug);
}

export function getAllBlogPosts(): ContentEntry[] {
  return readCollection("blog").sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")
  );
}

export function getBlogPostBySlug(slug: string): ContentEntry | undefined {
  return getAllBlogPosts().find((entry) => entry.slug === slug);
}
