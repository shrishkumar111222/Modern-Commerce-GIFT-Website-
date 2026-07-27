"use client";

import * as React from "react";
import { ZoomIn } from "lucide-react";
import type { IllustrationTheme } from "@/types";
import { Illustration } from "@/components/shared/illustration";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  theme: IllustrationTheme;
  imageCount: number;
  productName: string;
}

export function ProductGallery({ theme, imageCount, productName }: ProductGalleryProps) {
  const [active, setActive] = React.useState(0);
  const [zoomStyle, setZoomStyle] = React.useState<React.CSSProperties>({});
  const [isZooming, setIsZooming] = React.useState(false);
  const count = Math.max(1, imageCount);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  }

  return (
    <div>
      <div
        className="group border-border relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl border"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
      >
        <Illustration
          theme={theme}
          seed={active}
          className={cn(
            "h-full w-full transition-transform duration-300",
            isZooming && "scale-150",
          )}
          iconClassName="h-32 w-32"
          style={zoomStyle}
        />
        <span className="text-ink-muted shadow-soft absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold">
          <ZoomIn className="h-3.5 w-3.5" /> Hover to zoom
        </span>
      </div>

      {count > 1 && (
        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label={`${productName} image thumbnails`}
        >
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`View image ${i + 1} of ${count}`}
              onClick={() => setActive(i)}
              className={cn(
                "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors",
                active === i ? "border-primary-600" : "border-border hover:border-primary-300",
              )}
            >
              <Illustration
                theme={theme}
                seed={i}
                className="h-full w-full"
                iconClassName="h-6 w-6"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
