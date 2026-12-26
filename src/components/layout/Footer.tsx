"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { site } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";

const links = [
  { href: site.github, label: "GitHub", Icon: FaGithub },
  { href: site.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
];

export default function Footer() {
  const { messages } = useLanguage();

  return (
    <footer className="relative z-20 w-full border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-3 py-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground font-mono">
          &copy; {new Date().getFullYear()} {messages.footer}{" "}
          <span className="text-foreground font-medium">{site.name}</span>.
        </p>
        <div className="flex items-center gap-4">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-brand-strong"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
          <a
            href="#hero"
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-brand-strong"
          >
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
