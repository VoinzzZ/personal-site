import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { Metadata } from "next";
import { findPostBySlug, getPosts } from "@/lib/blog";
import { CustomMDX } from "@/components/shared/MdxRenderer";
import { translations, type Language } from "@/i18n/translations";

interface Props {
  params: Promise<{ slug: string }>;
}

function resolveLanguage(
  cookieStore: Awaited<ReturnType<typeof cookies>>,
): Language {
  return cookieStore.get("preferred-language")?.value === "id" ? "id" : "en";
}

export async function generateStaticParams() {
  const posts = getPosts("en");
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cookieStore = await cookies();
  const post = findPostBySlug(slug, resolveLanguage(cookieStore));

  if (!post) return {};

  return {
    title: post.metadata.title,
    description: post.metadata.summary,
    openGraph: {
      type: "article",
      title: post.metadata.title,
      description: post.metadata.summary,
      ...(post.metadata.image && { images: [post.metadata.image] }),
    },
  };
}

export default async function JournalDetailPage({ params }: Props) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const language = resolveLanguage(cookieStore);
  const messages = translations[language];
  const post = findPostBySlug(slug, language);

  if (!post) {
    notFound();
  }

  const tagColors: Record<string, string> = {
    "Node.js": "bg-foreground text-background border-foreground",
    Go: "bg-secondary text-foreground border-input",
    Fullstack: "bg-card text-foreground border-foreground/40",
  };

  const backLink = (
    <Link
      href="/journals"
      className="inline-flex items-center gap-1.5 font-sans text-sm text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors"
    >
      <span aria-hidden="true">←</span>
      <span>{messages.journals.backList}</span>
    </Link>
  );

  return (
    <article className="min-h-screen py-10 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="hidden md:block mb-10">{backLink}</div>

        <header className="mb-10 pb-8 border-b border-border/70">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono text-muted-foreground">
              {new Date(post.metadata.publishedAt).toLocaleDateString(
                language === "id" ? "id-ID" : "en-US",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                },
              )}
            </span>
            <span className="text-muted-foreground">·</span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded border ${
                tagColors[post.metadata.tag] ||
                "text-muted-foreground border-input bg-secondary"
              }`}
            >
              {post.metadata.tag}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground font-sans leading-tight">
            {post.metadata.title}
          </h1>
        </header>

        {post.metadata.image && (
          <div className="mb-10 relative w-full aspect-video overflow-hidden rounded-lg bg-secondary">
            <Image
              src={post.metadata.image}
              alt={post.metadata.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="py-2">
          <CustomMDX source={post.content} />
        </div>

        <div className="hidden md:flex justify-end mt-8">{backLink}</div>
        <div className="mt-8 text-center md:hidden">{backLink}</div>
      </div>
    </article>
  );
}
