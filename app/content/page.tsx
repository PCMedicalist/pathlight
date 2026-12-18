import type { Metadata } from "next";
import Link from "next/link";
import { contentStatus } from "../../data/content-status";

export const metadata: Metadata = {
  title: "Content review status",
  description:
    "What Pathlight has reviewed, what is still a draft, and what needs clinical, legal, or verification work.",
  alternates: {
    canonical: "/content",
  },
};

export default function ContentStatusPage() {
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
          Content status
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          What has been reviewed, and what has not
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Last updated: 2026-12-18. This page is a public status view, not a
          formal clinical or legal review record.
        </p>
      </header>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Content inventory
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <tr>
                <th className="py-2 pr-3">Page</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {contentStatus.map((item) => (
                <tr key={item.path}>
                  <td className="py-3 pr-3">
                    <Link
                      href={item.path}
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {item.title}
                    </Link>
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                      {item.path}
                    </span>
                  </td>
                  <td className="py-3 pr-3">
                    <span className="inline-flex rounded-full border border-yellow-300 bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-700 dark:text-gray-300">
                    {item.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Review checklist
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Clinical accuracy and scope of practice.</li>
          <li>Lived-experience review, including language and cultural fit.</li>
          <li>Plain-language reading level and translation quality.</li>
          <li>Emergency routing, 911/988 guidance, and local numbers.</li>
          <li>Legal and privacy review.</li>
          <li>Accessibility review, including screen readers and keyboard use.</li>
          <li>Local resource contact verification and refresh dates.</li>
          <li>Data source review for state, territory, and municipal information.</li>
        </ul>
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Review sign-off
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          A completed review should record the reviewer role, date, scope, any
          required changes, and the approval status. Until that record exists,
          the statuses above remain pending.
        </p>
        <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 p-3 dark:border-gray-800">
            <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Reviewer role
            </p>
            <p className="mt-1 text-gray-800 dark:text-gray-200">Pending</p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3 dark:border-gray-800">
            <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Date
            </p>
            <p className="mt-1 text-gray-800 dark:text-gray-200">Pending</p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3 dark:border-gray-800">
            <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Approval
            </p>
            <p className="mt-1 text-gray-800 dark:text-gray-200">Pending</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
        <p className="font-medium">Emergency help</p>
        <p className="mt-1">
          If you or someone else is in immediate danger, call 911 or your local
          emergency number. In the U.S., call or text 988 for 24/7 crisis
          support. Review status does not change emergency guidance.
        </p>
      </section>
    </main>
  );
}