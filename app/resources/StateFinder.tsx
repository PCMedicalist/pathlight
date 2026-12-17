"use client";

import { useState } from "react";
import { dataSource, stateAgencies } from "@/data/resources";

export default function StateFinder() {
  const [selected, setSelected] = useState("");
  const agency = stateAgencies.find((item) => item.state === selected);
  const tel = agency ? `tel:${agency.phone.replace(/[^\d]/g, "")}` : "";

  return (
    <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            State and territory lookup
          </p>
          <h2 className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
            Find your state single state agency
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            The single state agency oversees state substance use and mental
            health treatment programs. Select a state or territory to view its
            published contact details.
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-200">
          {stateAgencies.length} entries
        </span>
      </div>

      <div className="mt-4">
        <label
          htmlFor="state-selector"
          className="block text-sm font-medium text-gray-800 dark:text-gray-200"
        >
          State or territory
        </label>
        <select
          id="state-selector"
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        >
          <option value="">Choose a state or territory</option>
          {stateAgencies.map((item) => (
            <option key={item.state} value={item.state}>
              {item.state} ({item.abbr})
            </option>
          ))}
        </select>
      </div>

      {agency ? (
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/30">
          <h3 className="font-medium text-gray-900 dark:text-gray-100">
            {agency.organization}
          </h3>
          <p className="mt-1 whitespace-pre-line text-sm text-gray-700 dark:text-gray-300">
            {agency.address}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a
              href={tel}
              className="font-medium text-blue-700 hover:underline dark:text-blue-300"
            >
              {agency.phone}
            </a>
            {agency.email ? (
              <a
                href={`mailto:${agency.email}`}
                className="font-medium text-blue-700 hover:underline dark:text-blue-300"
              >
                {agency.email}
              </a>
            ) : null}
            {agency.website ? (
              <a
                href={agency.website}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-blue-700 hover:underline dark:text-blue-300"
              >
                Visit website
              </a>
            ) : null}
          </div>
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-gray-300 p-4 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
          Select a state or territory to see its single state agency contact.
        </p>
      )}

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        Source:{" "}
        <a
          href={dataSource.url}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          {dataSource.name}
        </a>{" "}
        ({dataSource.section}), retrieved {dataSource.retrieved}. This is a
        historical directory snapshot; verify before use.
      </p>
    </section>
  );
}