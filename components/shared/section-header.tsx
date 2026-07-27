import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  href,
  hrefLabel = "View all",
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn(align === "center" && "max-w-2xl")}>
        {eyebrow && (
          <p className="text-secondary-700 mb-2 text-xs font-bold tracking-widest uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="text-ink text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
          {title}
        </h2>
        {subtitle && <p className="text-ink-muted mt-2">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="text-primary-700 inline-flex shrink-0 items-center gap-1 text-sm font-semibold hover:underline"
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
