"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { messages } = useLanguage();

  return (
    <footer className="relative z-20 w-full border-t border-border bg-background">
      <div className="max-w-7xl mx-auto py-4 text-center px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground font-mono">
          &copy; 2026 {messages.footer}{" "}
          <span className="text-foreground font-medium">Antony Kurniawan</span>.
        </p>
      </div>
    </footer>
  );
}
