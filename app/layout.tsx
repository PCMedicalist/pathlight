import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "./ServiceWorkerRegister";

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
  },
  twitter: {
    card: "summary",
    title: "Pathlight | Substance Use Support",
    description:
      "Private, local-first support for coping strategies and de-escalation, with local resource guidance.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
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
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-gray-900 focus:shadow"
        >
          Skip to content
        </a>
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
