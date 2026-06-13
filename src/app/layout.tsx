import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { CAFE_LOCATION } from "@/config/location";
import { OG_IMAGE, SITE_URL } from "@/lib/images";
import "./globals.css";

const themeScript = `
  (() => {
    try {
      const stored = localStorage.getItem("velvet-roast-theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const resolved = stored === "light" || stored === "dark"
        ? stored
        : prefersDark
          ? "dark"
          : "light";
      document.documentElement.setAttribute("data-theme", resolved);
      document.documentElement.style.colorScheme = resolved;
    } catch {}
  })();
`;

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Velvet Roast | Luxury Specialty Coffee Brand",
    template: "%s | Velvet Roast"
  },
  description: "Crafted Moments, Perfectly Brewed. Experience luxury coffee, single-origin espresso extraction, slow cold brews, and fresh daily pastries at Velvet Roast.",
  keywords: ["velvet roast", "luxury coffee", "specialty coffee", "espresso bar", "cold brew reserve", "premium cafe", "latte art workshop"],
  authors: [{ name: "Velvet Roast Team" }],
  icons: {
    icon: [
      { url: "/images/brand/logo-mark.svg", type: "image/svg+xml" },
      { url: "/images/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/images/brand/apple-touch-icon.png",
  },
  openGraph: {
    title: "Velvet Roast | Luxury Specialty Coffee",
    description: "Crafted Moments, Perfectly Brewed. Experience our cinematic lounge and award-winning signature espresso extractions.",
    url: SITE_URL,
    siteName: "Velvet Roast",
    locale: "en_US",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Velvet Roast specialty coffee lounge" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet Roast | Luxury Specialty Coffee",
    description: "Experience premium coffee, cold brew reserve, and fresh daily artisanal pastries at Velvet Roast.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness Schema Markup JSON
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "Velvet Roast",
    "image": OG_IMAGE,
    "@id": "https://velvetroast.com",
    "url": "https://velvetroast.com",
    "telephone": CAFE_LOCATION.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Coffee Street",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "23:00"
      }
    ],
    "servesCuisine": "Coffee, Bakery, Cafe",
    "priceRange": "$$"
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="site-shell grain-overlay">
        <ThemeProvider>
          <SmoothScrollProvider>
            <LoadingScreen />
            <ScrollProgress />
            <Navbar />
            <main className="site-main flex min-h-screen flex-col pt-[5.25rem]">
              {children}
            </main>
            <Footer />
            <BackToTop />
            <CookieConsent />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
