import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import ReadingProgress from "@/components/layout/ReadingProgress";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { site } from "@/constants";
import "./globals.css";

const ChatWidget = dynamic(() => import("@/components/chat/ChatWidget"));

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
  metadataBase: new URL(site.url),
  title: {
    default: "Antony Kurniawan — Full Stack Developer",
    template: "%s — Antony Kurniawan",
  },
  description:
    "Personal portfolio of Antony Kurniawan — Full Stack Developer building web and mobile apps end to end, from database design to production deployment. Open for Software Developer, IT Staff, and IT Support roles.",
  openGraph: {
    type: "website",
    siteName: "Antony Kurniawan",
    title: "Antony Kurniawan — Full Stack Developer",
    description: site.tagline,
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Surabaya", addressCountry: "ID" },
  sameAs: [site.github, site.linkedin, site.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      style={{ colorScheme: "dark" }}
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full antialiased scroll-smooth dark`}
    >
      <head>
        {/* Apply saved light theme before first paint (pages are statically rendered, dark by default) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("preferred-theme")==="light"){var d=document.documentElement;d.classList.remove("dark");d.style.colorScheme="light"}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground antialiased relative transition-colors duration-200 overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
            >
              Skip to content
            </a>
            <ReadingProgress />
            <Navbar />
            <main id="main" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
