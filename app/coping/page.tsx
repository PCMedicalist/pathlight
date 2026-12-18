import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Coping Toolkit",
  description:
    "Practical, self-paced coping exercises for hard moments, including grounding, breathing, urge surfing, reaching out, and relapse prevention.",
  alternates: {
    canonical: "/coping",
    languages: {
      en: "/coping",
      es: "/coping/es",
    },
  },
};

const exercises = [
  {
    title: "5-4-3-2-1 grounding",
    bestFor: "When your mind is racing, you feel dissociated, or you need to come back to the present.",
    steps: [
      "Name 5 things you can see.",
      "Name 4 things you can physically feel.",
      "Name 3 things you can hear.",
      "Name 2 things you can smell, or 2 smells you like.",
      "Name 1 thing you can taste, or 1 thing you like about yourself.",
      "Pause and notice one slow breath.",
    ],
  },
  {
    title: "Slow box breathing",
    bestFor: "When your body is tense or you are trying to steady yourself before a decision.",
    steps: [
      "Breathe in through your nose for about 4 seconds.",
      "Hold gently for about 4 seconds.",
      "Breathe out for about 4 seconds.",
      "Hold gently for about 4 seconds.",
      "Repeat for 1 to 2 minutes.",
      "If holding feels uncomfortable, skip the holds and just breathe slowly.",
    ],
  },
  {
    title: "Urge surfing",
    bestFor: "When a craving or urge feels strong and you want to postpone a decision.",
    steps: [
      "Rate the urge from 0 to 10.",
      "Notice where you feel it in your body.",
      "Describe it like weather: tight, hot, restless, loud.",
      "Remind yourself: an urge is a wave, not an order.",
      "Set a 10-minute timer and do one small action: water, walk, text someone, or change rooms.",
      "Re-rate the urge. It may not disappear, but it often changes.",
    ],
  },
  {
    title: "Reach out",
    bestFor: "When you are alone with a hard feeling or want support before acting.",
    steps: [
      "Choose one person you trust or a warm line.",
      "Send a short message: \"I'm having a hard time and wanted to check in.\"",
      "You do not have to explain everything.",
      "Ask for what you need: a listen, a distraction, or a ride.",
      "If you cannot reach anyone, use a local crisis line or emergency number if you are in danger.",
    ],
  },
  {
    title: "Change the state",
    bestFor: "When you need a short break from a loop or a high-risk setting.",
    steps: [
      "Stand up or change rooms if it is safe.",
      "Drink water.",
      "Put on one song or step outside for a minute.",
      "Do one small physical action: stretch, wash your hands, or walk to another room.",
      "Return to the urge-surfing or grounding exercise after a few minutes.",
    ],
  },
  {
    title: "Relapse prevention check",
    bestFor: "When you are planning ahead or noticing a pattern.",
    steps: [
      "Name the trigger or situation.",
      "Name the early warning signs.",
      "Choose one action that buys time.",
      "Identify one person or place that can help.",
      "Reduce access to the substance if it is safe and appropriate.",
      "Schedule a check-in with yourself or someone else later.",
    ],
  },
];

export default function CopingPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
        <p className="font-semibold">These are general coping skills.</p>
        <p className="mt-1">
          They are not a substitute for medical or mental health care. Stop if
          an exercise makes you feel worse. If you or someone else is in
          immediate danger, call 911 or your local emergency number. In the
          U.S., call or text 988 for 24/7 crisis support.
        </p>
      </div>

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to chat
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Coping toolkit
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Help for the next few minutes
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Choose one exercise. You do not have to do it perfectly. The goal
              is to buy time and make the next choice a little safer.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
          <Link
            href="/coping/es"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Español (borrador)
          </Link>
          <PrintButton />
        </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {exercises.map((exercise, index) => (
          <article
            key={exercise.title}
            className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <h2 className="font-medium text-gray-900 dark:text-gray-100">
              {exercise.title}
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {exercise.bestFor}
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-gray-700 dark:text-gray-300">
              {exercise.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        ))}
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          If you want a plan instead of a single exercise
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          A safety plan can hold your warning signs, coping steps, people to
          reach, reasons to keep going, and emergency steps in one private,
          browser-encrypted place.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/safety-plan"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Open my safety plan
          </Link>
          <Link
            href="/resources"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Local resources
          </Link>
        </div>
      </section>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Pathlight does not keep
        chat messages or personal information after the session ends.
      </p>
    </main>
  );
}