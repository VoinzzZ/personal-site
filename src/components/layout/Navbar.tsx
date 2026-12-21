"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { navItems } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { messages } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navItems
      .filter((item) => item.sectionId)
      .map((item) => item.sectionId!);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Track pending scroll after client-side nav to home
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  useEffect(() => {
    if (pendingSection && pathname === "/") {
      const id = setTimeout(() => {
        document
          .getElementById(pendingSection)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        setPendingSection(null);
      }, 100);
      return () => clearTimeout(id);
    }
  }, [pathname, pendingSection]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        // Section not on current page — navigate client-side to home, scroll after route change
        setPendingSection(sectionId);
        router.push("/");
      }
      setMenuOpen(false);
    },
    [router],
  );

  return (
    <>
      <nav className="w-full border-b border-border bg-background/85 backdrop-blur-md sticky top-0 z-50 font-mono text-xs md:text-sm">
        <div className="w-full">
          <div className="flex items-center justify-between h-12 md:h-14 px-4 sm:px-6 lg:px-8">
            <div className="shrink-0">
              <Link
                href="/"
                onClick={(e) => {
                  setMenuOpen(false);
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="font-sans text-sm sm:text-base font-semibold tracking-tight text-foreground hover:text-brand-strong transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Antony <span className="text-muted-foreground font-normal">Kurniawan</span>
              </Link>
            </div>

            {/* Desktop nav items */}
            <div className="hidden md:flex items-center gap-5 lg:gap-7">
              {navItems.map((item) => {
                const isActive =
                  item.sectionId && pathname === "/"
                    ? activeSection === item.sectionId
                    : pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                const label = item.sectionId
                  ? messages.nav[item.sectionId as keyof typeof messages.nav]
                  : item.name;

                const baseClass =
                  "relative py-1.5 px-1 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";
                const stateClass = isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1 after:right-1 after:h-px after:bg-foreground/35 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.16,1,0.3,1)]";

                const indicator = isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    aria-hidden="true"
                    className="absolute bottom-0 left-1 right-1 h-0.5 bg-brand-strong"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 400,
                            damping: 35,
                            mass: 0.8,
                          }
                    }
                  />
                );

                return item.sectionId ? (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.sectionId!)}
                    className={`${baseClass} ${stateClass}`}
                  >
                    <span>{label}</span>
                    {indicator}
                  </button>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${baseClass} ${stateClass}`}
                  >
                    <span>{label}</span>
                    {indicator}
                  </a>
                );
              })}
              <div className="flex items-center gap-2 ml-1">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <LanguageToggle />
              <ThemeToggle />
              <button
                className="p-2 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? messages.nav.closeMenu : messages.nav.openMenu}
              >
                {menuOpen ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu modal overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex md:hidden flex-col items-center justify-center"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="flex flex-col items-center gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map((item) => {
              const isActive =
                item.sectionId && pathname === "/"
                  ? activeSection === item.sectionId
                  : pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <div key={item.name}>
                  {item.sectionId ? (
                    <button
                      onClick={() => scrollToSection(item.sectionId!)}
                      className={`text-xl font-mono font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "text-brand-strong underline underline-offset-8 decoration-2"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {messages.nav[item.sectionId as keyof typeof messages.nav]}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`block text-xl font-mono font-medium transition-colors ${
                        isActive
                          ? "text-brand-strong underline underline-offset-8 decoration-2"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
