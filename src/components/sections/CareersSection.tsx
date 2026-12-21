"use client";

import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function CareersSection() {
  const { messages } = useLanguage();
  const experiences = messages.careers.experiences;

  return (
    <section
      id="careers"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60"
    >
      <div className="w-full max-w-3xl mx-auto">
        <Reveal>
          <div className="text-xs text-muted-foreground font-mono mb-3 tracking-widest">
            02
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight mb-12">
            {messages.careers.heading}
          </h2>
        </Reveal>

        {experiences.length > 0 ? (
          <ol className="space-y-0">
            {experiences.map((exp, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === experiences.length - 1;

              return (
                <li
                  key={idx}
                  className={`relative pl-8 sm:pl-10 ${isLast ? "pb-0" : "pb-12"}`}
                >
                  {/* Timeline rail bounded strictly between first and last node */}
                  {!isFirst && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[5px] top-0 h-2.5 w-px bg-border"
                    />
                  )}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[5px] top-2.5 bottom-0 w-px bg-border"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full bg-brand ring-4 ring-background"
                  />

                  <Reveal
                    delay={Math.min(idx, 4) * 0.06}
                    className={
                      isLast
                        ? ""
                        : "pb-8 border-b border-border/60"
                    }
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground font-sans leading-snug">
                        {exp.role}
                      </h3>
                      <span className="text-xs text-muted-foreground font-mono whitespace-nowrap sm:ml-4">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground font-sans mb-4">
                      {exp.company} — {exp.location}
                    </p>

                    <ul className="space-y-2 max-w-[65ch]">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-sm sm:text-[15px] text-muted-foreground font-sans leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            className="text-brand mt-0.5 shrink-0 font-mono"
                            aria-hidden="true"
                          >
                            –
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        ) : (
          <Reveal delay={0.06}>
            <div className="border-l-2 border-brand pl-5 py-2">
              <p className="text-muted-foreground font-sans text-base mb-2">
                {messages.careers.empty}
              </p>
              <span className="inline-flex items-center gap-2 text-foreground font-mono text-xs">
                <span
                  className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse"
                  aria-hidden="true"
                />
                {messages.careers.open}
              </span>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
