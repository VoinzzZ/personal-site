"use client";

import Reveal from "@/components/ui/Reveal";
import { skills } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

const CORE_SKILL_NAMES = new Set(["TypeScript", "Go", "React", "Next.js", "Node.js"]);

export default function AboutSection() {
  const { messages } = useLanguage();
  const coreSkills = skills.filter((s) => CORE_SKILL_NAMES.has(s.name));
  const otherSkills = skills.filter((s) => !CORE_SKILL_NAMES.has(s.name));

  return (
    <section
      id="about"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
          {/* Left column: narrow editorial prose */}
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

          {/* Right column: unboxed typographic skill list */}
          <Reveal delay={0.08} className="lg:pt-8">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground mb-4">
              {messages.about.skillsTitle}
            </h3>

            <ul className="divide-y divide-border/70 border-t border-b border-border/70 mb-8">
              {coreSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between py-3 text-foreground"
                >
                  <span className="inline-flex items-center gap-3 font-sans text-sm sm:text-base font-medium">
                    <span
                      className="text-lg text-muted-foreground"
                      aria-hidden="true"
                    >
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    core
                  </span>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground mb-2.5">
              {messages.about.otherToolsTitle}
            </h4>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed">
              {otherSkills.map((skill) => skill.name).join(" · ")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
