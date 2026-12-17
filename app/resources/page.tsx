import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pathlight | Local Support Resources",
  description:
    "National crisis lines and guidance for finding local shelters, detox, and treatment services.",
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
    <main className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6">
      <header className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Local Support Resources
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Pathlight does not store your location or personal information. Use
          these national lines and search tools to find services near you.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {resources.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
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

      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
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

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        This page is for general information and is not a substitute for
        professional advice.
      </p>
    </main>
  );
}
