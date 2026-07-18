import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export function AttorneyAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Portrait placeholder for ${name}`}
      className={cn(
        "flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-pine to-moss/70 font-heading text-3xl font-medium text-parchment",
        className
      )}
    >
      {initials(name)}
    </div>
  );
}
