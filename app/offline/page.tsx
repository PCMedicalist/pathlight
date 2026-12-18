import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "You are offline",
  description:
    "Pathlight is offline. Chat needs a connection. Saved safety plans and cached pages may still be available.",
  alternates: {
    canonical: "/offline",
    languages: {
      en: "/offline",
      es: "/offline/es",
    },
  },
};

export default function OfflinePage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Offline
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          You are offline
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Chat needs a connection to reach the local model. Some pages may still
          be available from the browser&apos;s offline cache. If you are in
          immediate danger, use a phone or another device to call 911 or your
          local emergency number. In the U.S., call or text 988.
        </p>
      </header>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          What may still work
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>A safety plan already saved in this browser.</li>
          <li>Pages that have been visited and cached by the offline support.</li>
          <li>Your device&apos;s emergency calling and other local apps.</li>
        </ul>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Chat messages are not stored. If you are waiting for a reply and lose
          connectivity, send the message again when you are back online or use a
          crisis line directly.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Try chat again
        </Link>
        <Link
          href="/safety-plan"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Open safety plan
        </Link>
        <Link
          href="/resources"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Local resources
        </Link>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400">
        <Link
          href="/offline/es"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Página de sin conexión en español (borrador)
        </Link>
      </p>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        If you need immediate help, do not wait for this page to load.
      </p>
    </main>
  );
}