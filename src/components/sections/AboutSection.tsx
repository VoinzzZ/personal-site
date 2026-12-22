"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

interface AboutSectionProps {
  hasPortrait?: boolean;
}

export default function AboutSection({ hasPortrait = false }: AboutSectionProps) {
  const { messages } = useLanguage();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 scroll-mt-20"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: narrow editorial prose & tools */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="text-xs text-muted-foreground font-mono mb-3 tracking-widest">
                01
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight mb-6">
                {messages.about.heading}
              </h2>
              <p className="text-base sm:text-lg text-foreground/90 font-sans leading-relaxed max-w-[60ch]">
                {messages.about.summary}
              </p>
            </Reveal>

            {/* Technologies & Tools list */}
            <Reveal delay={0.12}>
              <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground mb-3">
                {messages.about.techStackTitle}
              </h4>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed max-w-[55ch]">
                {skills.map((skill) => skill.name).join(" · ")}
              </p>
            </Reveal>
          </div>

          {/* Right column: Frameless Portrait Canvas + Focus Areas */}
          <div className="lg:col-span-5 relative space-y-6">
            <Reveal delay={0.08}>
              {/* Frameless Portrait Canvas with CSS Masking */}
              <div
                className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden select-none"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to left, black 70%, transparent 100%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to left, black 70%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              >
                {hasPortrait ? (
                  <Image
                    src="/images/profile.png"
                    alt="Antony Kurniawan Portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover object-top opacity-90 dark:opacity-80 transition-opacity duration-700"
                  />
                ) : (
                  /* High-End Atmospheric Placeholder with AK Monogram */
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-40 dark:opacity-30"
                      style={{
                        background:
                          "radial-gradient(circle at 75% 25%, var(--brand), transparent 55%), radial-gradient(circle at 25% 75%, rgba(253, 89, 3, 0.35), transparent 60%)",
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="font-display font-extrabold text-[12rem] sm:text-[14rem] leading-none text-foreground/[0.05] dark:text-foreground/[0.08] select-none tracking-tighter"
                    >
                      AK
                    </span>
                  </div>
                )}
              </div>

              {/* Focus Areas list (Direct on canvas, clean hairline divider) */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground pb-2">
                  <span>{messages.about.focusAreasTitle}</span>
                  <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                </div>
                {messages.hero.services.map((service, idx) => (
                  <div
                    key={service}
                    className="flex items-center justify-between text-xs sm:text-sm font-sans font-medium text-foreground/90 group"
                  >
                    <span className="group-hover:text-brand-strong transition-colors duration-150">
                      {service}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
