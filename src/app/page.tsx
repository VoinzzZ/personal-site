import fs from "fs";
import path from "path";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import CareersSection from "@/components/sections/CareersSection";
import JournalsSection from "@/components/sections/JournalsSection";
import ContactSection from "@/components/sections/ContactSection";
import dynamic from "next/dynamic";

const FallingNameSection = dynamic(
  () => import("@/components/sections/FallingNameSection"),
);
import { getPostListsByLang } from "@/lib/blog";

export default function Home() {
  // Read posts on the server at build time; client picks the active language
  const all = getPostListsByLang();
  const postsByLang = { en: all.en.slice(0, 3), id: all.id.slice(0, 3) };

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
          <JournalsSection postsByLang={postsByLang} />
          <ContactSection />
          {/* Interactive Outro: Falling Alphabet Letter Name Physics */}
          <FallingNameSection />
        </div>
      </div>
    </>
  );
}
