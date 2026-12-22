"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

interface ThemeOrigin {
  x: number;
  y: number;
}

const THEME_STORAGE_KEY = "preferred-theme";
const THEME_COOKIE_KEY = "preferred-theme";
const THEME_CHANGE_EVENT = "theme-change";
let themeTransitionSeq = 0;

function persistTheme(nextTheme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  document.cookie = `${THEME_COOKIE_KEY}=${nextTheme}; path=/; max-age=31536000; samesite=lax`;
}

function getThemeSnapshot(): Theme {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  const cookieTheme = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${THEME_COOKIE_KEY}=`))
    ?.split("=")[1];
  return cookieTheme === "light" ? "light" : "dark";
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme, origin?: ThemeOrigin) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  initialTheme = "dark",
}: {
  children: React.ReactNode;
  initialTheme?: Theme;
}) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    () => initialTheme,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    const cookieTheme = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${THEME_COOKIE_KEY}=`))
      ?.split("=")[1];

    if (cookieTheme !== theme) {
      persistTheme(theme);
    }
  }, [theme]);

  const applyTheme = (nextTheme: Theme) => {
    persistTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    flushSync(() => {
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    });
  };

  const setTheme = (nextTheme: Theme, origin?: ThemeOrigin) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!origin || !doc.startViewTransition || reducedMotion) {
      applyTheme(nextTheme);
      return;
    }

    const { x, y } = origin;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    const token = String(++themeTransitionSeq);
    root.dataset.themeTransitioning = token;

    const transition = doc.startViewTransition(() => {
      applyTheme(nextTheme);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 750,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    transition.finished
      .finally(() => {
        if (root.dataset.themeTransitioning === token) {
          delete root.dataset.themeTransitioning;
        }
      })
      .catch(() => {});
  };

  const toggleTheme = (origin?: ThemeOrigin) => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark", origin);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
