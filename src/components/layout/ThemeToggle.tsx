"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === "dark";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={messages.theme.darkMode}
      aria-pressed={isDark}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-card text-foreground transition-colors duration-150 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer ${className}`}
    >
      <motion.span
        key={isDark ? "sun" : "moon"}
        className="inline-flex items-center justify-center"
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, rotate: -45, scale: 0.8 }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, rotate: 0, scale: 1 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 360, damping: 22 }
        }
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </motion.span>
    </button>
  );
}
