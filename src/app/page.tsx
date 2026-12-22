import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import CareersSection from "@/components/sections/CareersSection";
import JournalsSection from "@/components/sections/JournalsSection";
import ContactSection from "@/components/sections/ContactSection";
import FallingNameSection from "@/components/sections/FallingNameSection";
import { getPosts } from "@/lib/blog";
import type { Language } from "@/i18n/translations";

export default async function Home() {
  const cookieStore = await cookies();
  const language: Language =
    cookieStore.get("preferred-language")?.value === "id" ? "id" : "en";

  // Read posts on the server so the homepage doesn't wait on /api/posts (TTFB)
  const posts = getPosts(language)
    .slice(0, 3)
    .map(({ metadata, slug }) => ({ metadata, slug }));

  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), "public/images/profile.png")
  );

  return (
    <>
      {/* Sticky Hero section stays pinned underneath as user scrolls */}
      <HeroSection />

      {/* Curtain sheet scrolls up and covers the hero with a smooth rounded overlap & shadow */}
      <div className="relative z-20 w-screen left-1/2 -translate-x-1/2 bg-background rounded-t-[2.5rem] sm:rounded-t-[3.5rem] border-t border-border/70 shadow-[0_-25px_60px_rgba(0,0,0,0.25)] dark:shadow-[0_-25px_60px_rgba(0,0,0,0.7)] -mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutSection hasPortrait={hasPortrait} />
          <CareersSection />
          <JournalsSection posts={posts} />
          <ContactSection />
          {/* Interactive Outro: Falling Alphabet Letter Name Physics */}
          <FallingNameSection />
        </div>
      </div>
    </>
  );
}
