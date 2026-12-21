"use client";

import Reveal from "@/components/ui/Reveal";
import { site } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ContactSection() {
  const { messages } = useLanguage();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="text-xs text-muted-foreground font-mono mb-3 tracking-widest">
              04
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground font-sans tracking-tight leading-tight mb-5">
              {messages.contact.heading}
            </h2>
            <p className="text-muted-foreground font-sans text-base sm:text-lg leading-relaxed max-w-[54ch]">
              {messages.contact.availability}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-8 space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-strong text-brand-foreground font-sans text-sm font-medium rounded-md hover:opacity-90 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {messages.contact.emailCta}
              </a>

              <a
                href="https://wa.me/6285194928597"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 border border-input text-foreground font-sans text-sm font-medium rounded-md hover:border-foreground/50 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {messages.contact.whatsappCta}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-border/70 font-sans text-sm">
              <a
                href="/cv.pdf"
                download="antony_kurniawan_CV.pdf"
                className="text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                {messages.contact.cvCta} ↓
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://www.instagram.com/voinz_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                Instagram ↗
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
