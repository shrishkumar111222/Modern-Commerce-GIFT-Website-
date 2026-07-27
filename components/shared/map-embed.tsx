import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function MapEmbed({ className }: { className?: string }) {
  const query = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.city}`,
  );

  return (
    <div className={cn("border-border overflow-hidden rounded-2xl border", className)}>
      <iframe
        title={`${siteConfig.name} store location map`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        className="h-full min-h-80 w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
