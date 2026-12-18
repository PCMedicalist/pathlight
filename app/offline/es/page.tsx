import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Estás sin conexión | Español",
  description:
    "Pathlight está sin conexión. El chat necesita conexión. Los planes de seguridad guardados y las páginas en caché pueden seguir disponibles.",
  alternates: {
    canonical: "/offline/es",
    languages: {
      en: "/offline",
      es: "/offline/es",
    },
  },
};

export default function OfflineSpanishPage() {
  return (
    <main
      id="main-content"
      lang="es"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/offline"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Ver la página de sin conexión en inglés
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Sin conexión
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Estás sin conexión
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          El chat necesita una conexión para alcanzar el modelo local. Algunas
          páginas todavía pueden estar disponibles desde la caché offline del
          navegador. Si está en peligro inmediato, use un teléfono u otro
          dispositivo para llamar al 911 o a su número de emergencia local. En
          Estados Unidos, llame o envíe un mensaje de texto al 988.
        </p>
      </header>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Lo que todavía puede funcionar
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Un plan de seguridad ya guardado en este navegador.</li>
          <li>Páginas que ha visitado y que la compatibilidad offline ha guardado en caché.</li>
          <li>El llamamiento de emergencia de su dispositivo y otras aplicaciones locales.</li>
        </ul>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Los mensajes del chat no se guardan. Si está esperando una respuesta y
          pierde la conexión, envíe el mensaje otra vez cuando vuelva en línea o
          use directamente una línea de crisis.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Intentar chat otra vez
        </Link>
        <Link
          href="/safety-plan/es"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Abrir plan de seguridad
        </Link>
        <Link
          href="/resources"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Recursos locales
        </Link>
      </div>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Si necesita ayuda inmediata, no espere a que cargue esta página.
      </p>
    </main>
  );
}