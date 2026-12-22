"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function LocalClock({ isTransparent = false }: { isTransparent?: boolean }) {
  const { messages } = useLanguage();
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const update = () => {
      setTimeStr(formatter.format(new Date()));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`flex items-center gap-2 font-mono text-xs select-none transition-colors duration-200 ${
        isTransparent ? "text-[#FAFAFA]" : "text-muted-foreground"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full animate-pulse ${
          isTransparent ? "bg-[#FAFAFA]" : "bg-brand"
        }`}
        aria-hidden="true"
      />
      <span
        className={`uppercase tracking-wider text-[10px] ${
          isTransparent ? "text-[#FAFAFA] font-medium" : "text-foreground/70"
        }`}
      >
        {messages.hero.localTime}:
      </span>
      <span
        className={`tabular-nums min-w-[5.8rem] ${
          isTransparent ? "text-[#FAFAFA] font-medium" : "text-foreground font-medium"
        }`}
      >
        {timeStr || "--:--:-- --"}
      </span>
      <span
        className={`text-[10px] ${
          isTransparent ? "text-[#FAFAFA]/80" : "text-muted-foreground"
        }`}
      >
        WIB
      </span>
    </div>
  );
}
