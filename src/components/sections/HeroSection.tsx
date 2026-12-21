"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/i18n/LanguageProvider";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function HeroSection() {
  const { messages } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.4,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_OUT_EXPO,
    },
  });

  return (
    <section
      id="hero"
      className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-6 px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:pt-32 sm:pb-28 min-h-0 sm:min-h-[calc(100vh-3.5rem)] flex items-center"
    >
      {/* Single subtle brand tint — full-bleed across viewport, scoped strictly to Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-screen -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 18% 22%, var(--brand-soft), transparent 72%)",
        }}
      />

      <div className="relative w-full max-w-5xl mx-auto text-left">
        <motion.div
          {...itemMotion(0)}
          className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6"
        >
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          <span>{messages.hero.eyebrow}</span>
        </motion.div>

        <motion.h1
          {...itemMotion(0.06)}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-foreground font-sans leading-[1.02] mb-6"
        >
          Antony
          <br className="hidden sm:block" />{" "}
          Kurniawan
        </motion.h1>

        <motion.p
          {...itemMotion(0.12)}
          className="text-sm sm:text-lg md:text-xl text-foreground font-medium font-sans mb-4 flex flex-wrap items-center gap-x-3 gap-y-1"
        >
          {messages.hero.roles.map((role, index) => (
            <span key={role} className="inline-flex items-center gap-3">
              {index > 0 && (
                <span className="text-muted-foreground font-mono font-normal" aria-hidden="true">
                  /
                </span>
              )}
              <span>{role}</span>
            </span>
          ))}
        </motion.p>

        <motion.p
          {...itemMotion(0.18)}
          className="text-base sm:text-lg text-muted-foreground font-sans leading-relaxed max-w-[54ch] mb-8"
        >
          {messages.hero.tagline}
        </motion.p>

        <motion.div
          {...itemMotion(0.24)}
          className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 mb-10"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-strong text-brand-foreground font-sans text-sm font-medium rounded-md hover:opacity-90 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {messages.hero.ctaPrimary}
          </a>

          <a
            href="/cv.pdf"
            download="antony_kurniawan_CV.pdf"
            className="inline-flex items-center justify-center sm:justify-start gap-1.5 font-sans text-sm font-medium text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            <span>{messages.hero.ctaSecondary}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </motion.div>

        <motion.p
          {...itemMotion(0.3)}
          className="inline-flex items-center gap-2.5 text-xs md:text-sm text-muted-foreground font-mono"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse shrink-0"
            aria-hidden="true"
          />
          <span>
            {messages.hero.location} <span className="mx-1.5 text-border">·</span>{" "}
            {messages.hero.availability}
          </span>
        </motion.p>
      </div>
    </section>
  );
}
