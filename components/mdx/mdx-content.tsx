import { compileMDX } from "next-mdx-remote/rsc";

export async function MdxContent({ source }: { source: string }) {
  const { content } = await compileMDX({ source });

  return (
    <div
      className="prose prose-neutral max-w-none
        prose-headings:font-heading prose-headings:font-medium prose-headings:text-ink
        prose-p:text-walnut prose-li:text-walnut prose-strong:text-ink
        prose-a:text-brass prose-a:no-underline hover:prose-a:underline
        prose-hr:border-walnut/20"
    >
      {content}
    </div>
  );
}
