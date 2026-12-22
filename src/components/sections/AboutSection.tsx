"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  SiTypescript,
  SiJavascript,
  SiGo,
  SiPhp,
  SiCplusplus,
  SiDart,
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiPrisma,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiDocker,
  SiGooglecloud,
  SiLinux,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import ClaudeCodeIcon from "@/components/icons/ClaudeCodeIcon";
import AntigravityIcon from "@/components/icons/AntigravityIcon";
import CodexIcon from "@/components/icons/CodexIcon";
import HermesAgentIcon from "@/components/icons/HermesAgentIcon";
import { IoLogoVercel } from "react-icons/io5";

interface AboutSectionProps {
  hasPortrait?: boolean;
}

interface TechItem {
  name: string;
  icon: React.ReactNode;
  color: string;
}

export default function AboutSection({ hasPortrait = false }: AboutSectionProps) {
  const { language } = useLanguage();

  const techStackRows: {
    category: string;
    items: TechItem[];
  }[] = [
    {
      category: language === "id" ? "Bahasa" : "Languages",
      items: [
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
        { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
        { name: "Go", icon: <SiGo />, color: "#00ADD8" },
        { name: "PHP", icon: <SiPhp />, color: "#777BB4" },
        { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
        { name: "Dart", icon: <SiDart />, color: "#0175C2" },
      ],
    },
    {
      category: "Frontend & Mobile",
      items: [
        { name: "React", icon: <SiReact />, color: "#61DAFB" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "currentColor" },
        { name: "React Native", icon: <SiReact />, color: "#61DAFB" },
        { name: "Flutter", icon: <SiFlutter />, color: "#47C5FB" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
      ],
    },
    {
      category: language === "id" ? "Backend & Basis Data" : "Backend & DB",
      items: [
        { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
        { name: "Express.js", icon: <SiExpress />, color: "currentColor" },
        { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
        { name: "Prisma", icon: <SiPrisma />, color: "currentColor" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
        { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
        { name: "Supabase", icon: <SiSupabase />, color: "#3FCF8E" },
      ],
    },
    {
      category: language === "id" ? "Infrastruktur & Alat" : "Infra & Tools",
      items: [
        { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
        { name: "AWS", icon: <FaAws />, color: "#FF9900" },
        { name: "GCP", icon: <SiGooglecloud />, color: "#4285F4" },
        { name: "Linux", icon: <SiLinux />, color: "currentColor" },
        { name: "Git", icon: <SiGit />, color: "#F05032" },
        { name: "Vercel", icon: <IoLogoVercel />, color: "currentColor" },
        { name: "Postman", icon: <SiPostman />, color: "#FF6C37" },
      ],
    },
    {
      category: language === "id" ? "AI & Agen Mandiri" : "AI & Autonomous Tools",
      items: [
        { name: "Claude Code", icon: <ClaudeCodeIcon />, color: "currentColor" },
        { name: "Antigravity", icon: <AntigravityIcon />, color: "currentColor" },
        { name: "Codex", icon: <CodexIcon />, color: "currentColor" },
        { name: "Hermes Agent", icon: <HermesAgentIcon />, color: "currentColor" },
      ],
    },
  ];

  return (
    <section id="about" className="pt-16 pb-28 sm:py-28 lg:py-32 scroll-mt-20">
      <div className="w-full max-w-6xl mx-auto space-y-16 sm:space-y-20">
        {/* Top Header: Accent Label & Number */}
        <Reveal>
          <div className="flex items-center justify-between border-b border-border pb-4 mb-6 sm:mb-10">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-brand-strong animate-pulse" aria-hidden="true" />
              <h3 className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-brand-strong">
                {language === "id" ? "TENTANG SAYA" : "ABOUT ME"}
              </h3>
            </div>
            <span className="font-mono text-xs sm:text-sm tracking-widest text-muted-foreground select-none">
              01
            </span>
          </div>
        </Reveal>

        {/* Main Editorial Statement with Integrated AK Badge */}
        <Reveal delay={0.06}>
          <div className="relative flex flex-col lg:block">
            {/* Portrait card (9:16, photo goes in public/images/profile.png): centered under the headline on mobile, floated right on desktop */}
            <div className="order-2 lg:order-none lg:float-right lg:ml-12 lg:mb-4 mt-10 lg:mt-2 shrink-0 w-full lg:w-auto">
              <div className="relative rounded-2xl overflow-hidden aspect-[9/16] w-56 sm:w-60 lg:w-52 border border-border bg-card shadow-xl group select-none mx-auto lg:mx-0">
                {hasPortrait ? (
                  <Image
                    src="/images/profile.png"
                    alt="Antony Kurniawan Portrait"
                    fill
                    sizes="(max-width: 1024px) 240px, 208px"
                    className="object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <div
                      className="absolute inset-0 opacity-25 dark:opacity-30"
                      style={{
                        background:
                          "radial-gradient(circle at 60% 40%, var(--brand), transparent 65%)",
                      }}
                    />
                    <span className="font-display font-black text-8xl text-foreground/20 tracking-tighter select-none">
                      AK
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-brand-strong font-semibold mt-3">
                      SURABAYA, ID
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Asymmetric Staggered Headline — Punchy 4-5 Balanced Lines */}
            <h2 className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] leading-[0.96] sm:leading-[0.95] text-center lg:text-left lg:indent-[22%] w-full">
              {language === "id" ? (
                <>
                  <span className="text-[#18181B] dark:text-[#FAFAFA]">
                    SAYA MEMBANGUN APLIKASI WEB & MOBILE
                  </span>{" "}
                  <span className="text-neutral-500 dark:text-neutral-400 font-bold">
                    mulai dari
                  </span>{" "}
                  <span className="text-neutral-500 dark:text-neutral-400 font-bold">
                    BACKEND
                  </span>{" "}
                  <span className="text-[#18181B] dark:text-[#FAFAFA]">
                    YANG ANDAL HINGGA ANTARMUKA YANG BERSIH.
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[#18181B] dark:text-[#FAFAFA]">
                    I BUILD WEB & MOBILE APPLICATIONS
                  </span>{" "}
                  <span className="text-neutral-500 dark:text-neutral-400 font-bold">
                    from
                  </span>{" "}
                  <span className="text-[#18181B] dark:text-[#FAFAFA]">
                    RELIABLE
                  </span>{" "}
                  <span className="text-neutral-500 dark:text-neutral-400 font-bold">
                    BACKENDS
                  </span>{" "}
                  <span className="text-[#18181B] dark:text-[#FAFAFA]">
                    TO CLEAN USER INTERFACES.
                  </span>
                </>
              )}
            </h2>

            <div className="clear-both" />
          </div>
        </Reveal>

        {/* Tech Stack Block: 4 Clean Rows with Floating Logos */}
        <Reveal delay={0.12}>
          <div className="pt-10 sm:pt-14 border-t border-border space-y-6">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-strong" aria-hidden="true" />
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-brand-strong">
                {language === "id" ? "KEAHLIAN TEKNOLOGI" : "CORE ENGINEERING"}
              </h4>
            </div>

            <div className="divide-y divide-border/60">
              {techStackRows.map((row, rowIdx) => (
                <div
                  key={row.category}
                  className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 group text-center sm:text-left"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold sm:w-44 shrink-0 text-center sm:text-left">
                    {row.category}
                  </span>

                  {/* Skills Grid: Centered on mobile layout, left-aligned on desktop */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 flex-1">
                    {row.items.map((item, idx) => (
                      <span
                        key={item.name}
                        className="animate-gentle-float inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/70 bg-card/80 hover:border-brand-strong/50 hover:bg-card text-xs sm:text-sm font-sans font-medium text-[#18181B] dark:text-[#FAFAFA] transition-all duration-200 hover:-translate-y-1 shadow-sm group/item cursor-default select-none"
                        style={{
                          animationDelay: `-${((rowIdx * 0.8 + idx * 0.45) % 3.5).toFixed(2)}s`,
                        }}
                      >
                        <span
                          className="text-sm sm:text-base transition-transform duration-200 group-hover/item:scale-110 inline-flex items-center justify-center"
                          style={{
                            color: item.color === "currentColor" ? undefined : item.color,
                          }}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
