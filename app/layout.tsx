import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "./ServiceWorkerRegister";
import MotionToggle from "./components/MotionToggle";
import SiteNav from "./components/SiteNav";
import { SITE_URL } from "@/lib/site-url";

const COPYRIGHT_YEAR = 2026;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Pathlight | Substance Use Support",
    template: "%s | Pathlight",
  },
  description:
    "Private, local-first support for coping strategies and de-escalation, with local resource guidance.",
  applicationName: "Pathlight",
  authors: [{ name: "Pathlight by PCMedicalist" }],
  metadataBase: new URL(SITE_URL),
  keywords: [
    "substance use support",
    "coping strategies",
    "de-escalation",
    "local resources",
  ],
  openGraph: {
    title: "Pathlight | Substance Use Support",
    description:
      "Private, local-first support for coping strategies and de-escalation, with local resource guidance.",
    type: "website",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Pathlight | Substance Use Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathlight | Substance Use Support",
    description:
      "Private, local-first support for coping strategies and de-escalation, with local resource guidance.",
    images: ["/og.png"],
  },
  appleWebApp: {
    capable: true,
    title: "Pathlight",
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-gray-900 focus:shadow"
        >
          Skip to content
        </a>
        <ServiceWorkerRegister />
        <SiteNav />
        {children}
        <footer className="mx-auto w-full max-w-3xl px-4 pb-4 text-center text-xs text-gray-500 dark:text-gray-400">
          <p>
            © {COPYRIGHT_YEAR} Pathlight. All Rights Reserved.
          </p>
          <p className="mt-1">
            Pathlight is not a substitute for professional medical or
            emergency care.
          </p>
          <nav
            aria-label="Footer"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
          >
            <Link href="/offline" className="underline">
              Offline
            </Link>
            <Link href="/coping/es" className="underline">
              Español (draft)
            </Link>
          </nav>
          <div className="mt-2">
            <MotionToggle />
          </div>
        </footer>
      </body>
    </html>
  );
}
