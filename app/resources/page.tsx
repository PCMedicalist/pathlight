import type { Metadata } from "next";
import Link from "next/link";
import StateFinder from "./StateFinder";
import LocalHelpFinder from "./LocalHelpFinder";
import { localHelp, nationalContacts, stateAgencies } from "@/data/resources";
import { municipalDirectory } from "@/data/municipal-directory";

export const metadata: Metadata = {
  title: "Local Support Resources",
  description:
    "National crisis lines, state and territory agency contacts, and guidance for finding local shelters, detox, and treatment services.",
  alternates: {
    canonical: "/resources",
    languages: {
      en: "/resources",
      es: "/resources/es",
    },
  },
};

const resources = [
  {
    category: "Immediate crisis",
    items: [
      "Call or text 988 (U.S. Suicide & Crisis Lifeline) for 24/7 support.",
      "If you or someone else is in immediate danger, call 911 or go to the nearest emergency room.",
    ],
  },
  {
    category: "Substance use treatment",
    items: [
      "SAMHSA National Helpline: 1-800-662-4357 (free, confidential, 24/7).",
      "Use findtreatment.gov to locate local detox, outpatient, and medication-assisted treatment options.",
    ],
  },
  {
    category: "Housing and shelter",
    items: [
      "Dial 211 or visit 211.org for local shelter, housing, and food assistance.",
      "Contact your local continuum of care or community action agency for homelessness services.",
    ],
  },
  {
    category: "Harm reduction and support groups",
    items: [
      "Look for local harm reduction programs, syringe services, and peer support groups.",
      "Ask a trusted person, health clinic, or library for local meeting listings.",
    ],
  },
];

export default function Resources() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5" />
              <path d="M12 8h.01" />
            </svg>
          </span>
          <p>
            <span className="font-semibold">Immediate help?</span> If you or
            someone else is in immediate danger, call 911 or go to the nearest
            emergency room. For 24/7 crisis support in the U.S., call or text{" "}
            <span className="font-semibold">988</span>.
          </p>
        </div>
      </div>

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to chat
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Local support
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Local Support Resources
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Pathlight does not store your location or personal information. Use
          these national lines and search tools to find services near you.
        </p>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link
            href="/safety-plan"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Create a private safety plan →
          </Link>
          <Link
            href="/coping"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Open the coping toolkit →
          </Link>
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          <Link
            href="/resources/es"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Recursos locales en español (borrador)
          </Link>
        </p>
      </header>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          National contacts
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {nationalContacts.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-gray-200 p-3 dark:border-gray-800"
            >
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {item.name}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {item.detail}
              </p>
              <a
                href={item.href}
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className="mt-2 inline-block text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
              >
                Open
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {resources.map((group, index) => (
          <div
            key={group.category}
            className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <h2 className="font-medium text-gray-900 dark:text-gray-100">
              {group.category}
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <StateFinder />

      <LocalHelpFinder />

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Local and municipal help
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {localHelp.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 p-3 dark:border-gray-800"
            >
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <Link
            href="/resources/municipalities"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Open the municipal resource pilot →
          </Link>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Pilot directory of {municipalDirectory.length} official public health agency pages and
            general contact lines. Not an exhaustive local list.
          </p>
        </div>
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          How to find local help
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Call 211 or visit 211.org for local shelter, housing, food, and treatment referrals.</li>
          <li>Use findtreatment.gov to search by ZIP code for substance use treatment services.</li>
          <li>Contact your local health department, community action agency, or a trusted clinic for current options.</li>
          <li>If you need immediate help, call 911 or go to the nearest emergency room.</li>
        </ol>
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Data coverage and verification
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          The state and territory lookup contains {stateAgencies.length}{" "}
          entries: the 50 states, the District of Columbia, and eight U.S.
          territories. Local municipal and county contacts vary by jurisdiction,
          so this page uses 211 and FindTreatment.gov ZIP search as the current
          local lookup paths rather than a static list of every city and town.
        </p>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Source:{" "}
          <a
            href="https://www.samhsa.gov/data/sites/default/files/reports/rpt35993/SA%20facilites/SU%20Directory/National_Directory_SA_facilities_final_04272022.pdf"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-700 underline dark:text-blue-300"
          >
            SAMHSA 2022 National Directory
          </a>
          , section “2022 State Substance Abuse Agencies,” retrieved
          2026-12-17. Verify phone numbers, hours, and eligibility before you
          rely on them.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Back to chat
        </Link>
        <Link
          href="/resources"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Refresh resources
        </Link>
      </div>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        This page is for general information and is not a substitute for
        professional advice. <Link href="/privacy" className="underline">Privacy</Link>
      </p>
    </main>
  );
}
