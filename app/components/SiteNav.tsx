"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MotionToggle from "./MotionToggle";
import { useEffect, useState } from "react";

const PRIMARY_LINKS = [
  { href: "/", label: "Chat" },
  { href: "/coping", label: "Coping" },
  { href: "/resources", label: "Resources" },
  { href: "/safety-plan", label: "Safety plan" },
  { href: "/content", label: "Content status" },
  { href: "/privacy", label: "Privacy" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNav() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="border-b border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-xs sm:text-sm">
          <p>In immediate danger? Call 911 or your local emergency number.</p>
          <p className="hidden sm:inline">
            In the U.S., call or text 988 for 24/7 crisis support.
          </p>
          <Link
            href="/resources"
            className="font-semibold underline underline-offset-2 hover:no-underline"
          >
            Get help
          </Link>
        </div>
      </div>

      <header className="relative sticky top-[env(safe-area-inset-top)] z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100"
          >
            Pathlight
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 min-h-11 ${
                    active
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            className="min-h-11 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 lg:hidden dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-900"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          id="site-mobile-nav"
          aria-label="Main mobile"
          className={`absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-gray-200 bg-white px-4 py-3 shadow-lg lg:hidden dark:border-gray-800 dark:bg-gray-950 ${
            open ? "block" : "hidden"
          }`}
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="my-2 h-px bg-gray-200 dark:bg-gray-800" />
            <Link
              href="/offline"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
              onClick={() => setOpen(false)}
            >
              Offline
            </Link>
            <Link
              href="/coping/es"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
              onClick={() => setOpen(false)}
            >
              Español (draft)
            </Link>
            <MotionToggle className="mt-2 w-full text-left" />
            <p className="px-3 pt-2 text-xs text-gray-500 dark:text-gray-400">
              Spanish pages are drafts pending review.
            </p>
          </div>
        </nav>
      </header>
    </>
  );
}