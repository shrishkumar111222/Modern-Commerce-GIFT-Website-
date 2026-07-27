import { Heart } from "lucide-react";
import { InstagramIcon } from "@/components/shared/social-icons";
import { instagramPosts } from "@/data/instagram";
import { SectionHeader } from "@/components/shared/section-header";
import { Illustration } from "@/components/shared/illustration";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site-config";

export function InstagramGallery() {
  return (
    <section className="bg-surface-muted py-14">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="@littlewonders.store"
          title="Follow Us on Instagram"
          href={siteConfig.social.instagram}
          hrefLabel="Follow along"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagramPosts.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.05}>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl"
                aria-label={`${post.caption} — view on Instagram`}
              >
                <Illustration
                  theme={post.theme}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-110"
                  iconClassName="h-10 w-10"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="h-5 w-5" />
                  <span className="flex items-center gap-1 text-xs font-semibold">
                    <Heart className="h-3.5 w-3.5 fill-white" /> {post.likes}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
