import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Pathlight handles messages, safety plans, and personal information.",
  alternates: {
    canonical: "/privacy",
    languages: {
      en: "/privacy",
      es: "/privacy/es",
    },
  },
};

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to chat
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Privacy
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          How Pathlight handles your information
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Last updated: 2026-12-17.
        </p>
      </header>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          No accounts and no required personal information
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Pathlight does not ask for a name, email address, phone number, or
          account. You can use the chat without identifying yourself. The app
          is designed for people who may not want their use or situation
          connected to an identity.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Chat messages
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Chat messages are held in memory on the server while a session is
          active and are lost when the server restarts. The app does not provide
          a message history or export. If you need to keep something, use the
          safety plan or write it down somewhere you trust.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Safety plan
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          A safety plan is encrypted in your browser with your passphrase and
          stored only in that browser&apos;s local storage. It is not uploaded
          to Pathlight. If you clear browser data or use a different device, the
          saved plan will not be available. If you forget the passphrase, the
          saved plan cannot be recovered.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Location and local resources
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Pathlight does not ask for or store your location. The ZIP-based
          treatment lookup opens FindTreatment.gov in a new tab; Pathlight does
          not send or store the ZIP code. State agency information is static
          reference data from a published directory.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Analytics, advertising, and third-party tracking
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          The app does not include advertising trackers or analytics
          instrumentation. It does not sell or share personal information.
          External links, such as FindTreatment.gov or 988, are governed by
          those services&apos; privacy practices.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Server and infrastructure logs
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          The application does not store chat content. Like any web service,
          hosting infrastructure may keep technical logs such as request
          timestamps, IP addresses, or error diagnostics. Operators should
          configure and retain those logs according to their own policy. This
          app does not intentionally collect message content for analytics.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Deleting information
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          To remove a saved safety plan, use the delete action on the safety
          plan page or clear that site&apos;s data in your browser. Chat
          sessions disappear when the server restarts. If you need certainty,
          use a private device and clear browser data after use.
        </p>
      </section>

      <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
        <h2 className="font-medium">Emergency help</h2>
        <p className="mt-2">
          If you or someone else is in immediate danger, call 911 or your local
          emergency number. In the U.S., call or text 988 for 24/7 crisis
          support. Privacy protections do not replace emergency services.
        </p>
      </section>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        This page is general information, not legal advice. For content review
        status, see{" "}
        <Link
          href="/content"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Content review status
        </Link>
        .
      </p>
      <p className="text-center text-sm text-gray-600 dark:text-gray-400">
        <Link
          href="/privacy/es"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Página de privacidad en español (borrador)
        </Link>
      </p>
    </main>
  );
}