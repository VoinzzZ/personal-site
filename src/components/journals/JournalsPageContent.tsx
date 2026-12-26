"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import FlipCard from "@/components/journals/FlipCard";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { BlogPost } from "@/lib/blog";

type PostListItem = Pick<BlogPost, "metadata" | "slug">;

export default function JournalsPageContent({
  postsByLang,
}: {
  postsByLang: Record<"en" | "id", PostListItem[]>;
}) {
  const { messages, language } = useLanguage();
  const posts = postsByLang[language];

  return (
    <section className="min-h-screen py-10 sm:py-20 px-4">
      <div className="w-full max-w-5xl mx-auto">
        <Reveal>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight mb-2">
            {messages.journals.allHeading}
          </h1>
          <p className="text-muted-foreground font-sans text-sm mb-1">
            {messages.journals.total(posts.length)}
          </p>
          <p className="text-muted-foreground font-sans text-xs mb-6 sm:mb-8">
            {messages.journals.sourceLanguage}
          </p>
        </Reveal>

        <div className="mb-8">
          <BackLink label={messages.journals.backHome} />
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={Math.min(index, 4) * 0.06}>
                <FlipCard post={post} priority={index < 2} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-input rounded-xl p-12 text-center bg-card">
            <p className="text-muted-foreground font-sans text-base">
              {messages.journals.empty}
            </p>
          </div>
        )}

        <div className="flex justify-center md:justify-end mt-8">
          <BackLink label={messages.journals.backHome} />
        </div>
      </div>
    </section>
  );
}

function BackLink({ label }: { label: string }) {
  return (
    <Link
      href="/#journals"
      className="inline-flex items-center gap-1.5 font-sans text-sm text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors"
    >
      <span aria-hidden="true">←</span>
      <span>{label}</span>
    </Link>
  );
}
