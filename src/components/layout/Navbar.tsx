"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { navItems } from "@/constants";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function VisitorDetails() {
  const { messages } = useLanguage();
  const [ip, setIp] = useState<string>("—");
  const [loading, setLoading] = useState(true);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    fetch("https://api.ipify.org?format=json")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch");
        return r.json();
      })
      .then((d) => {
        setIp(d.ip);
        setLoading(false);
      })
      .catch(() => {
        setIp("—");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setUptime(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hidden md:flex items-center gap-4 leading-tight font-mono select-none">
      <span className="text-sm font-medium text-foreground tracking-wide">
        {messages.visitor.title}
      </span>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {messages.visitor.uptime}
          </span>
          <span className="text-foreground font-medium">{formatTime(uptime)}</span>
        </div>
        <div className="w-px h-5 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">IP</span>
          <span
            className={`font-medium ${loading ? "text-muted-foreground" : "text-foreground"}`}
          >
            {loading ? "..." : ip}
          </span>
        </div>
        <div className="w-px h-5 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {messages.visitor.status}
          </span>
          <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" aria-hidden="true" />
            {messages.visitor.online}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { messages } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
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
  }, []);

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
              <VisitorDetails />
              <span className="md:hidden text-sm font-medium text-foreground tracking-wide select-none">
                {messages.visitor.mobileTitle}
              </span>
            </div>

            {/* Desktop nav items */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              {navItems.map((item) => {
                const isActive = item.sectionId
                  ? activeSection === item.sectionId
                  : false;
                const label = item.sectionId
                  ? messages.nav[item.sectionId as keyof typeof messages.nav]
                  : item.name;

                const navItem = item.sectionId ? (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.sectionId!)}
                    className={`relative rounded-md px-2.5 py-1 text-sm font-normal transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      isActive
                        ? "text-brand-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-md bg-brand-strong"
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
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="rounded-md px-2.5 py-1 text-sm font-normal text-muted-foreground transition-colors duration-150 hover:text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {label}
                  </a>
                );

                return navItem;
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
            {navItems.map((item) => (
              <div key={item.name}>
                {item.sectionId ? (
                  <button
                    onClick={() => scrollToSection(item.sectionId!)}
                    className={`text-xl font-mono font-medium rounded-md px-4 py-1.5 transition-colors cursor-pointer ${
                      activeSection === item.sectionId
                        ? "bg-brand-strong text-brand-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {messages.nav[item.sectionId as keyof typeof messages.nav]}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="block text-xl font-mono font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
