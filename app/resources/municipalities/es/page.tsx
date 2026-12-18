import type { Metadata } from "next";
import Link from "next/link";
import { municipalDirectory } from "@/data/municipal-directory";
import { municipalNotesEs } from "@/data/municipal-directory-es";

export const metadata: Metadata = {
  title: "Directorio municipal de recursos | Español",
  description:
    "Un piloto en español con páginas oficiales de agencias de salud pública y líneas generales de contacto para dieciocho ciudades y condados estadounidenses.",
  alternates: {
    canonical: "/resources/municipalities/es",
    languages: {
      en: "/resources/municipalities",
      es: "/resources/municipalities/es",
    },
  },
};

export default function MunicipalPilotSpanishPage() {
  return (
    <main
      id="main-content"
      lang="es"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
        <p className="font-semibold">
          Directorio municipal en español, borrador pendiente de revisión.
        </p>
        <p className="mt-1">
          Esta es una traducción de trabajo. Aún no ha sido revisada por
          personal clínico ni por personas con experiencia vivida. Los nombres
          de las agencias y las páginas oficiales pueden estar en inglés.
          Verifique horarios, elegibilidad y datos de contacto antes de
          confiar en ellos. Si hay peligro inmediato, llame al 911. Para apoyo
          de crisis 24/7 en Estados Unidos, llame o envíe un mensaje de texto
          al 988.
        </p>
      </div>

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/resources/municipalities"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Ver el directorio municipal en inglés
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Ayuda municipal
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Directorio municipal de recursos
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Páginas oficiales de agencias de salud pública y líneas generales de
          contacto para {municipalDirectory.length} ciudades seleccionadas de
          Estados Unidos. Son puntos de partida, no referencias completas.
        </p>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Verificado por última vez: 2026-12-17.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {municipalDirectory.map((item, index) => (
          <article
            key={item.city}
            className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 40}ms` }}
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
              Abrir la página oficial de la agencia
            </a>
            {item.phone && (
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Línea general: {item.phone}
              </p>
            )}
            {item.address && (
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {item.address}
              </p>
            )}
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {municipalNotesEs[item.city] ?? item.note}
            </p>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Verificado el {item.verifiedOn}
            </p>
          </article>
        ))}
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Cómo usar este piloto
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Abra la página oficial de la agencia para la ciudad o condado donde está.</li>
          <li>Revise el horario, la elegibilidad y los servicios actuales en esa página.</li>
          <li>Use la línea general solo para preguntas del departamento; use 988 o 911 para crisis o emergencia.</li>
          <li>Si su ciudad no aparece, use 211, findtreatment.gov o su departamento local de salud.</li>
        </ol>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Cobertura y limitaciones
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Este piloto cubre {municipalDirectory.length} ciudades y usa páginas
          oficiales de agencias de salud pública. No incluye todos los condados,
          barrios o proveedores locales, y no es un sustituto de una referencia
          local actual. El directorio se ampliará y verificará con el tiempo.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/resources/municipalities"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Directorio en inglés
        </Link>
        <Link
          href="/resources/es"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Recursos locales en español
        </Link>
        <Link
          href="/safety-plan/es"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Plan de seguridad en español
        </Link>
      </div>
    </main>
  );
}