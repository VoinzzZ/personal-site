"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function LanguageToggle({
  className = "",
  isTransparent = false,
}: {
  className?: string;
  isTransparent?: boolean;
}) {
  const { language, messages, setLanguage } = useLanguage();

  return (
    <div
      className={`relative grid grid-cols-2 items-center overflow-hidden rounded-md border p-0.5 font-mono text-[11px] transition-colors duration-200 ${
        isTransparent
          ? "border-black/15 bg-white text-[#18181b] shadow-sm"
          : "border-input bg-card"
      } ${className}`}
      role="group"
      aria-label={messages.language}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-sm transition-transform duration-200 ease-out ${
          isTransparent ? "bg-[#18181b]" : "bg-foreground"
        } ${
          language === "en" ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {(["id", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLanguage(option)}
          className={`relative z-10 px-2 py-1 uppercase transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background ${
            isTransparent
              ? "focus-visible:ring-[#18181b]"
              : "focus-visible:ring-foreground"
          } ${
            language === option
              ? isTransparent
                ? "text-[#FAFAFA] font-medium"
                : "text-background font-medium"
              : isTransparent
                ? "text-[#52525b] hover:text-[#18181b] font-medium"
                : "text-muted-foreground hover:text-foreground"
          }`}
          aria-pressed={language === option}
          aria-label={`${messages.language}: ${option.toUpperCase()}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
