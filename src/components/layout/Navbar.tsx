"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import LocalClock from "./LocalClock";

export default function Navbar() {
  const { messages } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isTransparent = !isScrolled && pathname === "/";

  return (
    <header
      className={`w-full sticky top-0 z-50 font-mono text-xs md:text-sm transition-colors duration-200 ${
        isTransparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-background/85 backdrop-blur-md"
      }`}
    >
      <div className="w-full">
        <div className="relative flex items-center justify-between h-12 md:h-14 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Identity & Location */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`font-sans text-sm sm:text-base font-semibold tracking-tight transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isTransparent
                  ? "text-[#09090B] hover:text-[#09090B]/80 focus-visible:ring-black"
                  : "text-foreground hover:text-brand-strong focus-visible:ring-brand"
              }`}
            >
              Antony{" "}
              <span
                className={
                  isTransparent
                    ? "text-[#09090B] font-normal"
                    : "text-muted-foreground font-normal"
                }
              >
                Kurniawan
              </span>
            </Link>
            <div
              className={`w-px h-3.5 hidden xl:block transition-colors duration-200 ${
                isTransparent ? "bg-black/20" : "bg-border"
              }`}
              aria-hidden="true"
            />
            <span
              className={`hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider select-none transition-colors duration-200 ${
                isTransparent ? "text-[#09090B]" : "text-muted-foreground"
              }`}
            >
              <span
                className={
                  isTransparent
                    ? "text-[#09090B] font-medium"
                    : "text-foreground/70"
                }
              >
                {messages.hero.basedInLabel}:
              </span>{" "}
              {messages.hero.basedIn}
            </span>
          </div>

          {/* Center: Local Clock (anchored dead-center; never shifts when ThemeToggle expands) */}
          <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none hidden sm:flex items-center justify-center">
            <LocalClock isTransparent={isTransparent} />
          </div>

          {/* Right: Controls (Only LanguageToggle shifts slightly when ThemeToggle appears) */}
          <div className="flex items-center gap-2">
            <LanguageToggle isTransparent={isTransparent} />
            <div
              className={`transition-all duration-200 flex items-center ${
                isTransparent
                  ? "w-0 opacity-0 pointer-events-none -ml-2 overflow-hidden invisible"
                  : "w-8 opacity-100"
              }`}
              aria-hidden={isTransparent ? true : undefined}
            >
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
