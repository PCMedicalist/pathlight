import type { Metadata } from "next";
import Link from "next/link";
import { municipalDirectory } from "@/data/municipal-directory";

export const metadata: Metadata = {
  title: "Municipal Resource Pilot",
  description:
    "A pilot directory of official public health agency pages and general contact lines for selected U.S. cities and counties.",
  alternates: {
    canonical: "/resources/municipalities",
    languages: {
      en: "/resources/municipalities",
      es: "/resources/municipalities/es",
    },
  },
};

export default function MunicipalPilotPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
        <p className="font-semibold">Pilot directory</p>
        <p className="mt-1">
          This is a small pilot set of official public-health agency pages and
          general department contact lines. It is not an exhaustive list of every
          city, county, or local service. Verify hours, eligibility, and current
          contact information before relying on them. For immediate danger, call
          911. For 24/7 U.S. crisis support, call or text 988.
        </p>
      </div>

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/resources"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to local resources
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Municipal help
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Municipal resource pilot
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Official public health agency pages and general contact lines for{" "}
          {municipalDirectory.length} selected U.S. cities. These entries are
          start points, not complete referrals.
        </p>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Last verified: 2026-12-17.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {municipalDirectory.map((item, index) => (
          <article
            key={item.city}
            className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <h2 className="font-medium text-gray-900 dark:text-gray-100">
              {item.city}
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {item.agency}
            </p>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
            >
              Open official agency page
            </a>
            {item.phone && (
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                General line: {item.phone}
              </p>
            )}
            {item.address && (
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {item.address}
              </p>
            )}
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {item.note}
            </p>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Verified {item.verifiedOn}
            </p>
          </article>
        ))}
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          How to use this pilot
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Open the official agency page for the city or county you are in.</li>
          <li>Check the page for current hours, eligibility, and service locations.</li>
          <li>Use the general line only for department questions; use 988 or 911 for crisis or emergency help.</li>
          <li>If your city is not listed, use 211, findtreatment.gov, or your local health department.</li>
        </ol>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Coverage and limits
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          This pilot covers {municipalDirectory.length} cities and counties and uses official public health agency
          pages. It does not include every county, neighborhood, or local
          provider, and it is not a substitute for a current local referral.
          The directory will be expanded and verified over time.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/resources"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Back to local resources
        </Link>
        <Link
          href="/safety-plan"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Create a safety plan
        </Link>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400">
        <Link
          href="/resources/municipalities/es"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Directorio municipal en español (borrador)
        </Link>
      </p>
    </main>
  );
}