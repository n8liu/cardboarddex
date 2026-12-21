import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { Suspense } from "react";
import Link from "next/link";
import { AnalyticsTracker, AnalyticsPreference } from "@/components/analytics-tracker";

import { CommandPalette } from "@/components/command-palette-lazy";
import { NavHeader } from "@/components/nav-header";
import { CurrencyProvider } from "@/context/currency-context";
import { BinderProvider } from "@/context/binder-context";
import { MobileSearchFocus } from "@/components/mobile-search-focus";
import "./globals.css";


const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cardboarddex.app"),
  title: "CardboardDex - Pokémon Card Price Tracker & Market Analytics",
  description: "Pokémon card catalog and market analytics powered by Pokémon Price Tracker and matched eBay listings.",
  openGraph: { siteName: "CardboardDex", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={plexMono.variable}>
      <head>
        {/* Performance Resource Hints */}
        <link rel="preconnect" href="https://api.cardboarddex.app" />
        <link rel="dns-prefetch" href="https://api.cardboarddex.app" />
        <link rel="preconnect" href="https://product-images.tcgplayer.com" />
        <link rel="dns-prefetch" href="https://product-images.tcgplayer.com" />
        <link rel="preconnect" href="https://raw.githubusercontent.com" />
        <link rel="dns-prefetch" href="https://raw.githubusercontent.com" />
      </head>
      <body suppressHydrationWarning>
        <Suspense fallback={null}><AnalyticsTracker /></Suspense>
        <CurrencyProvider>
          <BinderProvider>
            <CommandPalette />
            <NavHeader />
            <MobileSearchFocus />
            {children}
            <footer className="border-t border-slate-200 bg-white">
              <div className="mx-auto max-w-[1600px] px-5 py-8 text-xs text-slate-500 sm:px-8">
                <nav aria-label="Resources" className="mb-4 flex flex-wrap gap-5 font-semibold text-slate-700">
                  <Link href="/faq" className="hover:underline">FAQ & Guides</Link>
                  <Link href="/faq#calendar" className="hover:underline">Release calendar</Link>
                  <Link href="/faq/guides/pokemon-tcg-history" className="hover:underline">Pokémon TCG history</Link>
                </nav>
                Pokémon catalog and market pricing via Pokémon Price Tracker. eBay comparisons use active listing prices, not completed sales.
                <AnalyticsPreference />
              </div>
            </footer>
          </BinderProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
