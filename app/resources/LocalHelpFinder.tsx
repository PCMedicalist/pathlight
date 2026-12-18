"use client";

import { useState } from "react";
import { stateAgencies } from "@/data/resources";

export default function LocalHelpFinder() {
  const [zip, setZip] = useState("");
  const [state, setState] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanZip = zip.trim();
    if (!/^\d{5}$/.test(cleanZip)) {
      setMessage("Enter a 5-digit ZIP code.");
      return;
    }
    if (!state) {
      setMessage("Choose a state or territory.");
      return;
    }
    const url = `https://findtreatment.gov/locator/listing?sZip=${encodeURIComponent(
      cleanZip,
    )}&sState=${encodeURIComponent(state)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("Opening FindTreatment.gov in a new tab. Pathlight does not send or store your ZIP code.");
  }

  return (
    <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        Local treatment lookup
      </p>
      <h2 className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
        Search treatment by ZIP code
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        This opens FindTreatment.gov with your ZIP and state. Pathlight does not send or store the ZIP code; it is used only to build the link in your browser.
      </p>

      <form className="mt-3 grid gap-3 sm:grid-cols-[120px_1fr_auto] sm:items-end" onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            ZIP
          </span>
          <input
            value={zip}
            onChange={(event) => setZip(event.target.value)}
            inputMode="numeric"
            maxLength={5}
            placeholder="12345"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            State or territory
          </span>
          <select
            value={state}
            onChange={(event) => setState(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          >
            <option value="">Choose a state or territory</option>
            {stateAgencies.map((item) => (
              <option key={item.state} value={item.abbr}>
                {item.state} ({item.abbr})
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Search treatment
        </button>
      </form>

      {message ? (
        <p role="status" className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          {message}
        </p>
      ) : null}
    </section>
  );
}