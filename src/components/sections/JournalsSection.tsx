"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

interface BlogMeta {
  title: string;
  publishedAt: string;
  summary: string;
  tag: string;
  image: string;
  github?: string;
  site?: string;
  stack: string[];
}

interface Post {
  metadata: BlogMeta;
  slug: string;
}

export default function JournalsSection({ posts }: { posts: Post[] }) {
  const { language, messages } = useLanguage();

  const featured =
    posts.find((post) => Boolean(post.metadata.image)) ?? posts[0];
  const companions = featured
    ? posts.filter((post) => post.slug !== featured.slug)
    : [];

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(
      language === "id" ? "id-ID" : "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      },
    );

  return (
    <section
      id="journals"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60"
    >
      <div className="w-full max-w-5xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <div className="text-xs text-muted-foreground font-mono mb-3 tracking-widest">
                03
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight">
                {messages.journals.heading}
              </h2>
            </div>

            <Link
              href="/journals"
              className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm self-start sm:self-auto"
            >
              <span>{messages.journals.viewAll}</span>
              <span
                className="group-hover:translate-x-1 transition-transform duration-150"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>

        {featured ? (
          <div className="space-y-12">
            {/* Featured editorial entry — landscape 16:9 image, no card box */}
            <Reveal delay={0.06}>
              <Link
                href={`/journals/${featured.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-6 lg:gap-10 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-lg"
              >
                {featured.metadata.image && (
                  <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-secondary">
                    <Image
                      src={featured.metadata.image}
                      alt={featured.metadata.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-muted-foreground mb-3">
                    <span className="text-brand-strong font-medium">
                      {messages.journals.featured}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.metadata.tag || "Blog"}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(featured.metadata.publishedAt)}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground font-sans tracking-tight leading-snug mb-3 group-hover:text-brand-strong group-hover:underline underline-offset-4 decoration-brand-strong/60 transition-colors duration-150">
                    {featured.metadata.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed line-clamp-3 mb-5 max-w-[52ch]">
                    {featured.metadata.summary}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium font-sans text-foreground group-hover:text-brand-strong transition-colors duration-150">
                    <span>{messages.journals.readArticle}</span>
                    <span
                      className="group-hover:translate-x-1 transition-transform duration-150"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* Companion entries — clean hairline list rows */}
            {companions.length > 0 && (
              <ul className="border-t border-border/70 divide-y divide-border/70">
                {companions.map((post, idx) => (
                  <li key={post.slug}>
                    <Reveal delay={Math.min(idx + 1, 4) * 0.06}>
                      <Link
                        href={`/journals/${post.slug}`}
                        className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                      >
                        <div className="min-w-0 sm:pr-6">
                          <h3 className="text-base sm:text-lg font-semibold text-foreground font-sans group-hover:text-brand-strong group-hover:underline underline-offset-4 decoration-brand-strong/60 transition-colors duration-150">
                            {post.metadata.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-4 shrink-0 text-xs font-mono text-muted-foreground">
                          <span>{post.metadata.tag || "Blog"}</span>
                          <span>{formatDate(post.metadata.publishedAt)}</span>
                          <span
                            className="text-foreground group-hover:text-brand-strong group-hover:translate-x-1 transition-all duration-150"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="border-l-2 border-brand pl-5 py-2">
            <p className="text-muted-foreground font-sans text-base">
              {messages.journals.empty}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
