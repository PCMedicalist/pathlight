import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Recursos locales de apoyo | Español",
  description:
    "Líneas de crisis nacionales, tratamiento, vivienda y orientación para encontrar ayuda local, en español.",
  alternates: {
    canonical: "/resources/es",
    languages: {
      en: "/resources",
      es: "/resources/es",
    },
  },
};

const nationalContacts = [
  {
    name: "Línea de crisis 988",
    detail:
      "Llame o envíe un mensaje de texto al 988 o chat en 988lifeline.org. Apoyo de crisis gratuito, confidencial y 24/7 en Estados Unidos.",
    href: "tel:+1988",
  },
  {
    name: "Emergencia: 911",
    detail:
      "Llame al 911 o vaya a la sala de emergencias más cercana si hay peligro inmediato.",
    href: "tel:+1911",
  },
  {
    name: "Línea nacional de ayuda de SAMHSA",
    detail:
      "1-800-662-4357 (1-800-662-HELP). Referencia e información sobre tratamiento gratuito y confidencial, 24/7.",
    href: "tel:+18006624357",
  },
  {
    name: "211",
    detail:
      "Llame al 211 o visite 211.org para referencias locales de refugio, vivienda, alimentos, salud y tratamiento.",
    href: "tel:+1211",
  },
  {
    name: "FindTreatment.gov",
    detail:
      "Busque por código postal para encontrar desintoxicación, atención ambulatoria y tratamiento con medicamentos.",
    href: "https://findtreatment.gov",
  },
];

const resourceGroups = [
  {
    category: "Tratamiento de uso de sustancias",
    items: [
      "Línea nacional de ayuda de SAMHSA: 1-800-662-4357 (gratuita, confidencial, 24/7).",
      "Use findtreatment.gov para buscar desintoxicación, atención ambulatoria y tratamiento con medicamentos por código postal.",
    ],
  },
  {
    category: "Vivienda y refugio",
    items: [
      "Llame al 211 o visite 211.org para refugio, vivienda y asistencia alimentaria local.",
      "Contacte con su programa de continuidad local o agencia de acción comunitaria para servicios de sin hogar.",
    ],
  },
  {
    category: "Reducción de daño y grupos de apoyo",
    items: [
      "Busque programas locales de reducción de daño, servicios de jeringas y grupos de apoyo paritario.",
      "Pregunte a una persona de confianza, una clínica o una biblioteca por listados locales de reuniones.",
    ],
  },
];

export default function ResourcesSpanishPage() {
  return (
    <main
      id="main-content"
      lang="es"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <div className="notice-enter rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-100">
        <p className="font-semibold">
          Contenido en español, borrador pendiente de revisión.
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
          href="/resources"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Volver a recursos locales en inglés
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Apoyo local
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Recursos locales de apoyo
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Pathlight no guarda su ubicación ni su información personal. Use estas
          líneas nacionales y herramientas de búsqueda para encontrar servicios
          cerca de usted.
        </p>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link
            href="/safety-plan/es"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Crear un plan de seguridad privado →
          </Link>
          <Link
            href="/coping/es"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Abrir el kit de afrontamiento en español →
          </Link>
        </div>
      </header>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Contactos nacionales
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {nationalContacts.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-gray-200 p-3 dark:border-gray-800"
            >
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {item.name}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {item.detail}
              </p>
              <a
                href={item.href}
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className="mt-2 inline-block text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
              >
                Abrir
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {resourceGroups.map((group, index) => (
          <div
            key={group.category}
            className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 60}ms` }}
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

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Cómo encontrar ayuda local
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
          <li>Llame al 211 o visite 211.org para refugio, vivienda, alimentos y referencias de tratamiento.</li>
          <li>Use findtreatment.gov para buscar tratamiento de uso de sustancias por código postal.</li>
          <li>Contacte con su departamento local de salud, agencia de acción comunitaria o una clínica de confianza para opciones actuales.</li>
          <li>Si necesita ayuda inmediata, llame al 911 o vaya a la sala de emergencias más cercana.</li>
        </ol>
      </section>

      <section className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Cobertura de datos y verificación
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          La búsqueda de agencias estatales y territorios contiene 59 entradas:
          los 50 estados, el Distrito de Columbia y ocho territorios de Estados
          Unidos. Los contactos municipales y de condado varían según la
          jurisdicción. Esta página usa 211 y la búsqueda por código postal de
          FindTreatment.gov como rutas de búsqueda local actuales, en lugar de una
          lista estática de cada ciudad y pueblo.
        </p>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          El{" "}
          <Link
            href="/resources/municipalities"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            directorio municipal piloto
          </Link>{" "}
          está en inglés e incluye diez agencias oficiales de salud pública y
          líneas generales. Verifique teléfonos, horarios y elegibilidad antes de
          usarlos.
        </p>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Fuente:{" "}
          <a
            href="https://www.samhsa.gov/data/sites/default/files/reports/rpt35993/SA%20facilites/SU%20Directory/National_Directory_SA_facilities_final_04272022.pdf"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-700 underline dark:text-blue-300"
          >
            Directorio Nacional de SAMHSA de 2022
          </a>
          , sección “2022 State Substance Abuse Agencies,” recuperada el
          2026-12-17. Verifique los datos antes de confiar en ellos.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/resources"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Volver a recursos en inglés
        </Link>
        <Link
          href="/safety-plan/es"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Plan de seguridad en español
        </Link>
      </div>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Esta página es información general y no es un sustituto de asesoría
        profesional.{" "}
        <Link href="/privacy/es" className="underline">
          Privacidad en español
        </Link>
      </p>
    </main>
  );
}