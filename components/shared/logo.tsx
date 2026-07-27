import Link from "next/link";
import { Gift } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("text-ink flex items-center gap-2", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="bg-primary-600 flex h-10 w-10 items-center justify-center rounded-xl text-white">
        <Gift className="h-5 w-5" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight">{siteConfig.name}</span>
        <span className="text-ink-subtle text-[10px] font-medium tracking-wide uppercase">
          Gifts &amp; Toys
        </span>
      </span>
    </Link>
  );
}
