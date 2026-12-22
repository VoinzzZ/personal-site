import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import { cookies } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import ReadingProgress from "@/components/layout/ReadingProgress";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { ThemeProvider, type Theme } from "@/components/theme/ThemeProvider";
import type { Language } from "@/i18n/translations";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Antony — Site",
  description:
    "Personal portfolio of Antony Kurniawan — Software Engineer & Full Stack Developer specializing in clean architectures and scalable backend systems.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const language: Language =
    cookieStore.get("preferred-language")?.value === "id" ? "id" : "en";
  const theme: Theme =
    cookieStore.get("preferred-theme")?.value === "light" ? "light" : "dark";

  return (
    <html
      lang={language}
      style={{ colorScheme: theme }}
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full antialiased scroll-smooth${theme === "dark" ? " dark" : ""}`}
    >
      <body className="min-h-full bg-background text-foreground antialiased relative transition-colors duration-200 overflow-x-clip">
        <ThemeProvider initialTheme={theme}>
          <LanguageProvider initialLanguage={language}>
            <ReadingProgress />
            <Navbar />
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {children}
            </main>
            <Footer />
            <ChatWidget />
            <Analytics />
            <SpeedInsights />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
