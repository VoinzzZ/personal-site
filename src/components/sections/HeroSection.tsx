"use client";

import { useRef } from "react";
import CodeParticles from "@/components/effects/CodeParticles";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaInstagram, FaDiscord } from "react-icons/fa6";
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
      className="relative lg:sticky lg:top-14 z-0 -mx-4 sm:-mx-6 lg:-mx-8 -mt-6 px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:py-0 min-h-[calc(100svh-3rem)] md:min-h-[calc(100svh-3.5rem)] flex items-center justify-center lg:justify-start"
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

      {/* Interactive CodeParticles Canvas — renders over full Hero and behind text z-10 (desktop only) */}
      <CodeParticles anchorRef={particleAnchorRef} />

      <div className="relative w-full max-w-7xl mx-auto py-4 sm:py-6 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-stretch">
          {/* Left Column: Headline, Tagline & Social Media Hub */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left z-10 w-full">
            <div>
            {/* Status & Category Eyebrow */}
            <motion.div
              {...itemMotion(0)}
              className="inline-flex flex-wrap items-center gap-1.5 sm:gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#09090B] mb-3 sm:mb-5 select-none"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#09090B] animate-pulse" aria-hidden="true" />
                <span className="text-[#09090B] font-semibold">{messages.hero.eyebrow}</span>
              </span>
              <span className="hidden sm:inline text-[#09090B]/40">/</span>
              <span className="text-[#09090B]/85 block sm:inline w-full sm:w-auto">{messages.hero.availability}</span>
            </motion.div>

            {/* Giant Poster Headline in deep solid black with fade through Y and W */}
            <motion.div {...itemMotion(0.06)} className="mb-5 sm:mb-8 select-none">
              <h1 className="font-display font-extrabold uppercase tracking-tight sm:tracking-tighter leading-[0.88] sm:leading-[0.86] text-[3.25rem] sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9.5rem] text-[#09090B]">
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
              className="text-sm sm:text-lg md:text-xl text-[#09090B]/85 font-normal font-sans leading-relaxed tracking-normal indent-6 sm:indent-12 md:indent-16 max-w-[46ch] mb-6 sm:mb-8"
            >
              {messages.hero.tagline}
            </motion.p>

            </div>

            {/* Left Column Bottom: Social Links Hub (Baselines synced with Right Column buttons) */}
            <motion.div
              {...itemMotion(0.24)}
              role="group"
              aria-label={messages.hero.connect}
              className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1 sm:pt-0"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#09090B]/85 font-semibold mr-1 hidden sm:inline-block select-none">
                {messages.hero.connect}:
              </span>

              {/* GitHub */}
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaGithub className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              {/* LinkedIn */}
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaLinkedinIn className="h-4 w-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>

              {/* Instagram */}
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaInstagram className="h-4 w-4" />
                <span className="hidden sm:inline">Instagram</span>
              </a>

              {/* Discord */}
              <a
                href={site.discord}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord Profile"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaDiscord className="h-4 w-4" />
                <span className="hidden sm:inline">Discord</span>
              </a>

              {/* WhatsApp */}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${site.email}`}
                aria-label="Email Antony"
                className="inline-flex items-center gap-2 min-h-10 min-w-10 sm:min-h-0 sm:min-w-0 justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#09090B] text-[#FAFAFA] font-sans text-xs sm:text-sm font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 shadow-sm shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">Email</span>
              </a>
            </motion.div>

            {/* Mobile-Only Action Buttons (Under Left Column when on mobile/tablet) */}
            <motion.div
              {...itemMotion(0.28)}
              className="flex lg:hidden flex-wrap items-center gap-2.5 pt-4 mt-2 border-t border-black/10"
            >
              <a
                href="/cv.pdf"
                download="antony_kurniawan_CV.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-black/20 bg-black/10 text-xs font-sans font-medium text-[#09090B] hover:bg-black/20 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black shrink-0"
              >
                <FileText className="h-3.5 w-3.5 opacity-80" />
                <span>{messages.hero.ctaSecondary}</span>
                <span className="opacity-70 text-xs" aria-hidden="true">↓</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#09090B] text-[#FAFAFA] font-sans text-xs font-semibold transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black shrink-0"
              >
                <span>{messages.hero.ctaProject}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: CodeParticles Stage + Action Buttons Underneath (Synced baseline with Connect hub) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between items-center relative z-10 lg:pt-8 xl:pt-10">
            {/* 3D CodeParticles Stage */}
            <div
              ref={particleAnchorRef}
              className="relative w-full max-w-[460px] sm:max-w-[500px] aspect-[1.97/1] h-auto flex items-center justify-center select-none"
            />

            {/* Action Bar Right: Swapped order (Download CV first, Start Project second) — frameless, no thin divider line */}
            <motion.div
              {...itemMotion(0.24)}
              className="w-full max-w-[460px] sm:max-w-[500px] flex items-center justify-between gap-3 sm:gap-4 mt-6 xl:mt-8 pt-1"
            >
              {/* Download CV Button */}
              <a
                href="/cv.pdf"
                download="antony_kurniawan_CV.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl border border-black/25 bg-black/10 text-xs sm:text-sm font-sans font-medium text-[#09090B] hover:bg-black/20 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black shrink-0 whitespace-nowrap"
              >
                <FileText className="h-4 w-4 opacity-80" />
                <span>{messages.hero.ctaSecondary}</span>
                <span className="opacity-70 text-xs" aria-hidden="true">↓</span>
              </a>

              {/* Primary Start a Project Button (Crisp White on Right Side) */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 flex-1 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-white text-[#09090B] font-sans text-xs sm:text-sm font-bold transition-all duration-150 hover:bg-white/90 hover:-translate-y-0.5 shadow-lg shadow-black/10 border border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span>{messages.hero.ctaProject}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
