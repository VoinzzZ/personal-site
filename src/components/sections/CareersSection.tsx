"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

interface CareerItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: readonly string[];
}

function TimelineItem({
  item,
  idx,
  isLast,
}: {
  item: CareerItem;
  idx: number;
  isLast: boolean;
}) {
  const itemRef = useRef<HTMLLIElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked progress for this segment (sequential relay)
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start 75%", "end 75%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <li
      ref={itemRef}
      className={`relative pl-8 sm:pl-9 ${isLast ? "pb-0" : "pb-10 sm:pb-12"}`}
    >
      {/* Static base rail to next node */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-[13.5px] w-px h-full bg-border/40 pointer-events-none"
        />
      )}

      {/* Animated dynamic drawing rail */}
      {!isLast && (
        <motion.span
          aria-hidden="true"
          className="absolute left-[5px] top-[13.5px] w-px h-full bg-brand-strong origin-top pointer-events-none z-[1]"
          style={{ scaleY: prefersReducedMotion ? 1 : scaleY }}
        />
      )}

      {/* Timeline Node Dot (animates scale on entry) */}
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full bg-brand-strong ring-4 ring-background z-10"
        whileInView={prefersReducedMotion ? {} : { scale: [0.85, 1.25, 1] }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />

      <Reveal delay={Math.min(idx, 4) * 0.06}>
        {/* Period Eyebrow */}
        <span className="text-[11px] sm:text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-1">
          {item.period}
        </span>

        {/* Role Title */}
        <h3 className="text-base sm:text-lg font-semibold text-foreground font-sans leading-snug mb-1">
          {item.role}
        </h3>

        {/* Company & Location */}
        <p className="text-xs sm:text-sm text-muted-foreground font-sans mb-3.5">
          {item.company} · {item.location}
        </p>

        {/* Highlights List */}
        <ul className="space-y-2">
          {item.highlights.map((h, i) => (
            <li
              key={i}
              className="text-xs sm:text-[13.5px] text-muted-foreground font-sans leading-relaxed flex items-start gap-2"
            >
              <span
                className="text-brand-strong mt-0.5 shrink-0 font-mono text-xs select-none"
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
}

export default function CareersSection() {
  const { messages } = useLanguage();
  const educationList = messages.careers.education;
  const experienceList = messages.careers.experiences;

  return (
    <section
      id="careers"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60"
    >
      <div className="w-full max-w-5xl mx-auto">
        <Reveal>
          <div className="text-xs text-muted-foreground font-mono mb-3 tracking-widest">
            02
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight mb-12 sm:mb-16">
            {messages.careers.heading}
          </h2>
        </Reveal>

        {/* Two-Column Split: Education on Left, Experience on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Column 1: Education */}
          <div>
            <div className="flex items-center justify-between pb-3 mb-8 border-b border-border/60">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground font-semibold">
                {messages.careers.educationTitle}
              </h3>
              <span className="text-[11px] font-mono text-muted-foreground">
                0{educationList.length}
              </span>
            </div>

            {educationList.length > 0 ? (
              <ol className="space-y-0">
                {educationList.map((item, idx) => (
                  <TimelineItem
                    key={idx}
                    item={item}
                    idx={idx}
                    isLast={idx === educationList.length - 1}
                  />
                ))}
              </ol>
            ) : (
              <p className="text-sm text-muted-foreground font-sans">
                {messages.careers.empty}
              </p>
            )}
          </div>

          {/* Column 2: Experience */}
          <div>
            <div className="flex items-center justify-between pb-3 mb-8 border-b border-border/60">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground font-semibold">
                {messages.careers.experienceTitle}
              </h3>
              <span className="text-[11px] font-mono text-muted-foreground">
                0{experienceList.length}
              </span>
            </div>

            {experienceList.length > 0 ? (
              <ol className="space-y-0">
                {/* 1. Main experiences (not last because closing node follows) */}
                {experienceList.map((item, idx) => (
                  <TimelineItem
                    key={idx}
                    item={item}
                    idx={idx}
                    isLast={false}
                  />
                ))}

                {/* 2. Opportunities Closing Node — completes the scroll-rail on right column */}
                <li className="relative pl-8 sm:pl-9 pt-1.5">
                  {/* Timeline Node Dot (pulsing active status) */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full bg-brand animate-pulse ring-4 ring-background z-10"
                  />

                  <Reveal delay={0.12}>
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-foreground font-medium">
                      <span>{messages.careers.open}</span>
                    </div>
                  </Reveal>
                </li>
              </ol>
            ) : (
              <p className="text-sm text-muted-foreground font-sans">
                {messages.careers.empty}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
