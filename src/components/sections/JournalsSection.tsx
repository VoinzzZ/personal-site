"use client";

import { useRef, useState } from "react";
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

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function JournalsSection({
  postsByLang,
}: {
  postsByLang: Record<"en" | "id", Post[]>;
}) {
  const { language, messages } = useLanguage();
  const posts = postsByLang[language];
  const [active, setActive] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const words = messages.journals.heading.split(" ");

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(language === "id" ? "id-ID" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  // Move the hover preview (no re-render: write the transform directly)
  const onMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    // Preview (288px wide) lives in the right gutter of the row, clear of the title text;
    // only the vertical position follows the cursor.
    const x = box.width - 288 - 56;
    const y = e.clientY - box.top - 80;
    if (previewRef.current)
      previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <section id="journals" className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60">
      <div className="w-full max-w-5xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10 sm:mb-14">
            <div>
              <div className="mb-6 font-mono text-xs tracking-widest text-muted-foreground">03</div>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-5xl sm:text-6xl lg:text-7xl text-foreground">
                {words.map((w, i) => (
                  <span key={w + i} className={`block ${i === words.length - 1 ? "text-brand-strong" : ""}`}>
                    {w}
                  </span>
                ))}
              </h2>
            </div>

            <Link
              href="/journals"
              className={`group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 rounded-sm self-start sm:self-auto ${focusRing}`}
            >
              <span>{messages.journals.viewAll}</span>
              <span className="group-hover:translate-x-1 transition-transform duration-150" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </Reveal>

        {posts.length > 0 ? (
          <ul
            onMouseMove={onMove}
            onMouseLeave={() => setActive(null)}
            className="group/list relative border-t border-border/70 divide-y divide-border/70"
          >
            {posts.map((post, idx) => (
              <li
                key={post.slug}
                onMouseEnter={() => setActive(post.slug)}
                className="transition-opacity duration-200 group-hover/list:not-hover:opacity-40"
              >
                <Reveal delay={Math.min(idx, 4) * 0.06}>
                  <Link
                    href={`/journals/${post.slug}`}
                    className={`group flex items-center gap-4 sm:gap-8 py-6 sm:py-8 rounded-sm ${focusRing}`}
                  >
                    <span className="font-display font-extrabold text-3xl sm:text-5xl text-muted-foreground/50 group-hover:text-brand-strong transition-colors duration-200 w-10 sm:w-16 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1 lg:pr-80 [@media(hover:none)]:lg:pr-0">
                      <h3 className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-2xl sm:text-4xl lg:text-5xl text-foreground group-hover:text-brand-strong group-hover:translate-x-2 transition-all duration-200">
                        {post.metadata.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        <span className="text-brand-strong">{post.metadata.tag || "Blog"}</span>
                        <span aria-hidden="true">/</span>
                        <span>{formatDate(post.metadata.publishedAt)}</span>
                      </div>
                    </div>

                    {/* Touch devices have no hover: show a small inline thumbnail instead */}
                    {post.metadata.image && (
                      <div className="relative h-14 w-20 sm:h-16 sm:w-24 shrink-0 overflow-hidden rounded-md bg-secondary [@media(hover:hover)]:hidden">
                        <Image src={post.metadata.image} alt="" fill sizes="96px" className="object-cover" />
                      </div>
                    )}

                    <span
                      className="hidden sm:block text-2xl text-foreground group-hover:text-brand-strong group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}

            {/* Cursor-following preview (hover devices only). Absolute inside the list: ancestors are transformed, so fixed would misplace it. */}
            <div
              ref={previewRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)]:block"
            >
              <div
                className={`relative w-72 aspect-video overflow-hidden rounded-xl bg-secondary shadow-2xl shadow-black/30 border border-border/60 transition-[opacity,scale] duration-200 ${
                  active ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                {posts.map(
                  (post) =>
                    post.metadata.image && (
                      <Image
                        key={post.slug}
                        src={post.metadata.image}
                        alt=""
                        fill
                        sizes="288px"
                        className={`object-cover transition-opacity duration-200 ${
                          active === post.slug ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    ),
                )}
              </div>
            </div>
          </ul>
        ) : (
          <div className="border-l-2 border-brand pl-5 py-2">
            <p className="text-muted-foreground font-sans text-base">{messages.journals.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}
