"use client";

import { useRef } from "react";
import CodeParticles from "@/components/effects/CodeParticles";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function HeroSection() {
  const { messages } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const particleAnchorRef = useRef<HTMLDivElement>(null);

  const itemMotion = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.45,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_OUT_EXPO,
    },
  });

  return (
    <section
      id="hero"
      className="relative lg:sticky lg:top-14 z-0 -mx-4 sm:-mx-6 lg:-mx-8 -mt-6 px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:py-0 min-h-[calc(100svh-3.5rem)] flex items-center"
    >
      {/* Full-bleed rich #FD5903 Orange background with subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 md:-top-14 bottom-0 left-1/2 w-screen -translate-x-1/2 bg-[#FD5903]"
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 25% 20%, #FF6E20, #FD5903 55%, #E64C00 100%)",
        }}
      />

      {/* Interactive CodeParticles Canvas — renders over full Hero and behind text z-10 */}
      <CodeParticles anchorRef={particleAnchorRef} />

      <div className="relative w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: All text in deep solid black (#09090B) for massive contrast (6.26:1) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            {/* Status & Category Eyebrow */}
            <motion.div
              {...itemMotion(0)}
              className="inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#09090B] mb-4 sm:mb-6 select-none"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#09090B] animate-pulse" aria-hidden="true" />
              <span className="text-[#09090B] font-semibold">{messages.hero.eyebrow}</span>
              <span className="text-[#09090B]/40">/</span>
              <span>{messages.hero.availability}</span>
            </motion.div>

            {/* Giant Poster Headline in deep solid black with fade through Y and W */}
            <motion.div {...itemMotion(0.06)} className="mb-6 sm:mb-8 select-none">
              <h1 className="font-display font-extrabold uppercase tracking-tight sm:tracking-tighter leading-[0.86] text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9.5rem] text-[#09090B]">
                <span className="block">
                  <span
                    className="inline-block text-[#09090B]"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to right, black 0%, black 82%, rgba(0, 0, 0, 0.4) 89%, transparent 95%)",
                      maskImage:
                        "linear-gradient(to right, black 0%, black 82%, rgba(0, 0, 0, 0.4) 89%, transparent 95%)",
                    }}
                  >
                    ANTONY
                  </span>
                </span>
                <span className="block">
                  <span
                    className="inline-block text-[#09090B]"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to right, black 0%, black 58%, rgba(0, 0, 0, 0.4) 68%, transparent 75%)",
                      maskImage:
                        "linear-gradient(to right, black 0%, black 58%, rgba(0, 0, 0, 0.4) 68%, transparent 75%)",
                    }}
                  >
                    KURNIAWAN
                  </span>
                </span>
              </h1>
            </motion.div>



            {/* Subheadline Tagline with balanced editorial first-line indent */}
            <motion.p
              {...itemMotion(0.18)}
              className="text-base sm:text-lg md:text-xl text-[#09090B]/85 font-normal font-sans leading-relaxed tracking-normal indent-10 sm:indent-14 md:indent-16 max-w-[46ch] mb-8 sm:mb-10"
            >
              {messages.hero.tagline}
            </motion.p>

            {/* Action Bar: Social Icons + Primary CTA & CV Link */}
            <motion.div
              {...itemMotion(0.24)}
              role="group"
              aria-label={messages.hero.connect}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span>{messages.hero.ctaProject}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-black/20 bg-black/10 text-[#09090B] transition-all duration-150 hover:bg-black/20 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaGithub className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-black/20 bg-black/10 text-[#09090B] transition-all duration-150 hover:bg-black/20 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaLinkedinIn className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              <a
                href={`mailto:${site.email}`}
                aria-label="Email Antony"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-black/20 bg-black/10 text-[#09090B] transition-all duration-150 hover:bg-black/20 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              <a
                href="/cv.pdf"
                download="antony_kurniawan_CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-black/20 bg-black/10 text-xs sm:text-sm font-sans font-medium text-[#09090B] hover:bg-black/20 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <FileText className="h-4 w-4 opacity-80" />
                <span>{messages.hero.ctaSecondary}</span>
                <span className="opacity-70 text-xs" aria-hidden="true">↓</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: CodeParticles Pure Frameless Stage — hidden on mobile, visible on lg+ */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-start items-center relative z-10 lg:pt-8 xl:pt-10">
            {/* Static wrapper matching the exact tight bounding box of </> icon (zero oversize trigger) */}
            <div
              ref={particleAnchorRef}
              className="relative w-full max-w-[460px] sm:max-w-[500px] aspect-[1.97/1] h-auto flex items-center justify-center select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
