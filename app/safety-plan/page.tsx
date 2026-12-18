import type { Metadata } from "next";
import Link from "next/link";
import SafetyPlanForm from "./SafetyPlanForm";

export const metadata: Metadata = {
  title: "My Safety Plan",
  description:
    "Create a private, browser-encrypted safety plan with coping steps, contacts, reasons to keep going, and emergency steps.",
  alternates: {
    canonical: "/safety-plan",
    languages: {
      en: "/safety-plan",
      es: "/safety-plan/es",
    },
  },
};

export default function SafetyPlanPage() {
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
          Private plan
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          My safety plan
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Write down the warning signs, coping steps, people to reach, reasons
          to keep going, and emergency steps you can use when it is hard to
          think clearly. This plan is encrypted with your passphrase and stored
          only in this browser.
        </p>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          <Link
            href="/safety-plan/es"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Plan de seguridad en español (borrador)
          </Link>
        </p>
      </header>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <SafetyPlanForm />
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
        <p>
          If you or someone else is in immediate danger, call 911 or your local
          emergency number. In the U.S., call or text 988 for 24/7 crisis
          support.
        </p>
        <Link
          href="/resources"
          className="font-medium underline"
        >
          Local resources
        </Link>
      </div>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        This plan is not a substitute for emergency care or professional
        advice.
      </p>
    </main>
  );
}