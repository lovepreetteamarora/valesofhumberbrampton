import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {
  GoogleTagManagerNoScript,
  GoogleTracking,
} from "@/components/GoogleTracking";
import { analyticsConfig } from "@/lib/analytics-config";
import { PROJECT, SITE_URL } from "@/lib/project";

const jakarta = localFont({
  src: "./fonts/jakarta-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-italic-variable.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const defaultTitle = PROJECT.seoTitle;
const defaultDescription =
  "Vales of the Humber by Trinity Point is bringing 42′, 45′ & 47′ single-detached homes to Countryside & McVean in Brampton. Request VIP floor plans, price lists, site plans and deposit details from Team Arora.";

export const viewport: Viewport = {
  themeColor: "#F69371",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${PROJECT.shortBrand} Brampton`,
  },
  description: defaultDescription,
  keywords: [
    "Vales of the Humber Brampton",
    "Vales of the Humber Trinity Point",
    "Trinity Point Brampton",
    "Vales of the Humber 42 45 47 detached homes",
    "Countryside and McVean new homes Brampton",
    "Northeast Brampton pre-construction detached homes",
    "Vales of the Humber floor plans",
    "Vales of the Humber prices",
    "Trinity Point Developments",
    "Brampton executive detached homes",
    "Team Arora Brampton",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: PROJECT.longName,
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_CA",
    images: [
      {
        url: "/images/vales-of-the-humber-hero.webp",
        width: 1920,
        height: 1080,
        alt: "Vales of the Humber Brampton by Trinity Point — rolling sunlit green valley near Countryside & McVean",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/vales-of-the-humber-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(analyticsConfig.googleSiteVerification
    ? {
        verification: {
          google: analyticsConfig.googleSiteVerification,
        },
      }
    : {}),
  category: "real estate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-CA"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-tp-paper text-tp-ink antialiased">
        <GoogleTagManagerNoScript />
        <GoogleTracking />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
