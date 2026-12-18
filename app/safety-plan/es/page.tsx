import type { Metadata } from "next";
import Link from "next/link";
import SafetyPlanFormEs from "./SafetyPlanFormEs";

export const metadata: Metadata = {
  title: "Plan de seguridad | Español",
  description:
    "Plan de seguridad privado para este navegador, con advertencia de borrador y estado de revisión.",
  alternates: {
    canonical: "/safety-plan/es",
    languages: {
      en: "/safety-plan",
      es: "/safety-plan/es",
    },
  },
};

export default function SafetyPlanSpanishPage() {
  return (
    <main
      id="main-content"
      lang="es"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
        <p className="font-semibold">
          Plan de seguridad en español, borrador pendiente de revisión.
        </p>
        <p className="mt-1">
          Esta página es una traducción de trabajo. Aún no ha sido revisada por
          personal clínico ni por personas con experiencia vivida. No sustituye
          la atención médica o de salud mental. Si está en peligro inmediato,
          llame al 911 o a su número de emergencia local. En Estados Unidos,
          llame o envíe un mensaje de texto al 988 para apoyo de crisis 24/7.
        </p>
      </div>

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/safety-plan"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Volver al plan de seguridad en inglés
        </Link>
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Plan de seguridad
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Mi plan para los momentos difíciles
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Guarde un plan privado solo en este navegador. Puede incluir
            señales de advertencia, lo que le ha ayudado, personas o lugares,
            razones para seguir y pasos de emergencia.
          </p>
        </div>
      </header>

      <SafetyPlanFormEs />

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Recordatorios importantes
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Su plan no se envía a Pathlight ni a ningún servidor.</li>
          <li>Use una contraseña larga que recuerde y que no use en otros sitios.</li>
          <li>Si comparte una computadora, borré el plan y cierre las pestañas al terminar.</li>
          <li>Si está en peligro inmediato, use el 911 o su número de emergencia local.</li>
          <li>El 988 ofrece apoyo de crisis en Estados Unidos las 24 horas.</li>
        </ul>
      </section>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Pathlight no guarda sus mensajes ni información personal.
      </p>
    </main>
  );
}