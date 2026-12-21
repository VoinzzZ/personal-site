"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  SiTypescript,
  SiGo,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiMongodb,
  SiMysql,
  SiGnubash,
  SiPrisma,
  SiNextdotjs,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { TbBrandPowershell } from "react-icons/tb";
import { VscTerminalCmd } from "react-icons/vsc";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { BlogPost } from "@/lib/blog";

const stackIcons: Record<string, ReactNode> = {
  TypeScript: <SiTypescript />,
  Go: <SiGo />,
  "Node.js": <SiNodedotjs />,
  Express: <SiExpress />,
  React: <SiReact />,
  MongoDB: <SiMongodb />,
  MySQL: <SiMysql />,
  Bash: <SiGnubash />,
  PowerShell: <TbBrandPowershell />,
  CMD: <VscTerminalCmd />,
  Prisma: <SiPrisma />,
  "Next.js": <SiNextdotjs />,
  Supabase: <SiSupabase />,
  "Tailwind CSS": <SiTailwindcss />,
  Vercel: <SiVercel />,
};

type PostListItem = Pick<BlogPost, "metadata" | "slug">;

export default function FlipCard({
  post,
  priority = false,
}: {
  post: PostListItem;
  priority?: boolean;
}) {
  const { messages } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const isShortTitle = post.metadata.title.length < 35;

  return (
    <div
      className="group relative h-84 sm:h-96 perspective-[1000px]"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-3d ${
          flipped ? "transform-[rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute inset-0 border border-border rounded-xl bg-card overflow-hidden backface-hidden hover:border-foreground/40 transition-all flex flex-col">
          {post.metadata.image && (
            <div className="relative w-full aspect-video overflow-hidden border-b border-border shrink-0">
              <Image
                src={post.metadata.image}
                alt={post.metadata.title}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          <div className="p-5 flex flex-col justify-between flex-1 min-h-0 relative">
            <div>
              <h3
                className={`font-semibold text-foreground font-sans group-hover:underline underline-offset-4 transition-colors line-clamp-3 ${isShortTitle ? "text-base sm:text-lg leading-snug" : "text-sm sm:text-base leading-snug"}`}
              >
                {post.metadata.title}
              </h3>
            </div>
            {post.metadata.stack && post.metadata.stack.length > 0 && (
              <div className="absolute bottom-5 left-5 flex items-center gap-3">
                {post.metadata.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-lg text-muted-foreground group-hover:text-foreground transition-colors duration-150"
                    title={tech}
                  >
                    {stackIcons[tech] || null}
                  </span>
                ))}
              </div>
            )}
            <div className="absolute bottom-5 right-5">
              <span className="text-xs text-muted-foreground font-mono">
                {post.metadata.publishedAt}
              </span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 border border-border rounded-xl bg-card backface-hidden transform-[rotateY(180deg)] flex flex-col items-center justify-center p-5 sm:p-6 gap-4 sm:gap-6">
          <h3 className="text-lg font-semibold text-foreground font-sans text-center line-clamp-3 px-4 leading-tight">
            {post.metadata.title}
          </h3>

          <div className="flex flex-col gap-3 w-full max-w-full sm:max-w-52">
            {post.metadata.site ? (
              <a
                href={post.metadata.site}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-card border border-input text-foreground font-sans text-sm font-medium text-center hover:bg-secondary hover:border-foreground/50 transition-colors duration-150 rounded-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
                <span>{messages.journals.visitSite}</span>
              </a>
            ) : post.metadata.github ? (
              <a
                href={post.metadata.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-card border border-input text-foreground font-sans text-sm font-medium text-center hover:bg-secondary hover:border-foreground/50 transition-colors duration-150 rounded-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>{messages.journals.viewGithub}</span>
              </a>
            ) : (
              <span className="w-full py-2.5 px-4 bg-secondary border border-border text-muted-foreground font-sans text-sm font-medium text-center rounded-md flex items-center justify-center gap-2 cursor-not-allowed select-none">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>{messages.journals.privateRepo}</span>
              </span>
            )}
            <Link
              href={`/journals/${post.slug}`}
              className="w-full py-2.5 px-4 bg-foreground border border-foreground text-background font-sans text-sm font-medium text-center hover:opacity-90 transition-opacity duration-150 rounded-md block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {messages.journals.readArticle}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
