"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { FaDiscord, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const channels = [
  { label: "WhatsApp", handle: site.phone, href: site.whatsapp, icon: FaWhatsapp },
  { label: "LinkedIn", handle: "in/antony-kurniawan", href: site.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", handle: "@VoinzzZ", href: site.github, icon: FaGithub },
  { label: "Instagram", handle: "@voinz_", href: site.instagram, icon: FaInstagram },
  { label: "Discord", handle: "voinz", href: site.discord, icon: FaDiscord },
];

export default function ContactSection() {
  const { messages, language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const words = messages.contact.heading.split(" ");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ponytail: clipboard blocked (insecure context) -> the mailto link still works
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 scroll-mt-20 border-t border-border/60">
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
          <Reveal>
            <div className="mb-6 font-mono text-xs tracking-widest text-muted-foreground">
              04
            </div>
            <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-6xl sm:text-7xl lg:text-8xl text-foreground mb-6">
              {words.map((w, i) => (
                <span key={w + i} className={`block ${i === words.length - 1 ? "text-brand-strong" : ""}`}>
                  {w}
                </span>
              ))}
            </h2>
            <p className="text-muted-foreground font-sans text-base sm:text-lg leading-relaxed max-w-[48ch] mb-8">
              {messages.contact.availability}
            </p>
            <a
              href="/cv.pdf"
              download="antony_kurniawan_CV.pdf"
              className={`inline-flex items-center gap-2 font-sans text-sm text-foreground underline underline-offset-4 decoration-border hover:text-brand-strong hover:decoration-brand-strong transition-colors duration-150 rounded-sm ${focusRing}`}
            >
              <FileText className="h-4 w-4" />
              {messages.contact.cvCta} ↓
            </a>
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            {/* Primary: email, with copy */}
            <div className="flex items-stretch rounded-2xl bg-brand-strong text-brand-foreground overflow-hidden shadow-lg shadow-brand-strong/20">
              <a
                href={`mailto:${site.email}`}
                className={`group flex-1 min-w-0 flex items-center gap-3 px-4 sm:px-5 py-5 hover:bg-black/10 transition-colors duration-150 ${focusRing}`}
              >
                <Mail className="h-5 w-5 shrink-0" />
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest opacity-80">
                    {messages.contact.emailCta}
                  </span>
                  <span className="block font-sans text-[13px] sm:text-base font-semibold break-all">{site.email}</span>
                </span>
                <ArrowUpRight className="ml-auto hidden sm:block h-5 w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={language === "id" ? "Salin email" : "Copy email"}
                className={`shrink-0 flex items-center gap-2 px-4 border-l border-white/20 font-mono text-[11px] uppercase tracking-widest hover:bg-black/10 transition-colors duration-150 cursor-pointer ${focusRing}`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span aria-live="polite" className="hidden sm:inline">
                  {copied ? (language === "id" ? "Tersalin" : "Copied") : language === "id" ? "Salin" : "Copy"}
                </span>
              </button>
            </div>

            {/* Other channels */}
            <ul className="rounded-2xl border border-border/70 bg-card/50 divide-y divide-border/70 overflow-hidden">
              {channels.map(({ label, handle, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-4 px-4 sm:px-5 py-4 hover:bg-brand-soft transition-colors duration-150 ${focusRing}`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-strong transition-colors duration-150" />
                    <span className="font-sans text-sm font-semibold text-foreground">{label}</span>
                    <span className="ml-auto font-mono text-xs text-muted-foreground truncate">{handle}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-strong transition-all duration-150" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
