import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "../PrintButton";

export const metadata: Metadata = {
  title: "Kit de afrontamiento | Español",
  description:
    "Ejercicios de afrontamiento para momentos difíciles, con advertencias de emergencia y estado de revisión de contenido.",
  alternates: {
    canonical: "/coping/es",
    languages: {
      en: "/coping",
      es: "/coping/es",
    },
  },
};

const exercises = [
  {
    title: "Anclaje 5-4-3-2-1",
    bestFor:
      "Cuando la mente se acelera, se siente desconexión o necesita volver al presente.",
    steps: [
      "Nombre 5 cosas que puede ver.",
      "Nombre 4 cosas que puede sentir físicamente.",
      "Nombre 3 cosas que puede oír.",
      "Nombre 2 cosas que puede oler, o 2 olores que le gusten.",
      "Nombre 1 cosa que puede saborear, o 1 cosa que le guste de sí mismo.",
      "Pausa y observe una respiración lenta.",
    ],
  },
  {
    title: "Respiración lenta en caja",
    bestFor:
      "Cuando el cuerpo está tenso o necesita estabilizarse antes de una decisión.",
    steps: [
      "Respire por la nariz durante unos 4 segundos.",
      "Guarde la respiración suavemente durante unos 4 segundos.",
      "Respire lentamente durante unos 4 segundos.",
      "Guarde la respiración suavemente durante unos 4 segundos.",
      "Repita durante 1 a 2 minutos.",
      "Si sujetar la respiración le resulta incómodo, omita las pausas y solo respire lento.",
    ],
  },
  {
    title: "Nada con la ola del impulso",
    bestFor:
      "Cuando un antojo o un impulso se siente fuerte y quiere posponer una decisión.",
    steps: [
      "Califique el impulso del 0 al 10.",
      "Notice dónde lo siente en el cuerpo.",
      "Descríbalo como el clima: apretado, caliente, inquieto, fuerte.",
      "Recuérdele que un impulso es una ola, no una orden.",
      "Pon un temporizador de 10 minutos y haga una acción pequeña: agua, caminar, escribir a alguien o cambiar de habitación.",
      "Vuelva a calificar el impulso. Puede no desaparecer, pero a menudo cambia.",
    ],
  },
  {
    title: "Contacta a alguien",
    bestFor:
      "Cuando está solo con un sentimiento difícil o quiere apoyo antes de actuar.",
    steps: [
      "Elija a una persona de confianza o a una línea de apoyo.",
      "Envíe un mensaje corto: «Estoy pasando un momento difícil y quería contactar.»",
      "No necesita explicar todo.",
      "Pida lo que necesita: escuchar, una distracción o un transporte.",
      "Si no puede contactar a nadie, use una línea local de crisis o el número de emergencia si está en peligro.",
    ],
  },
  {
    title: "Cambie el estado",
    bestFor:
      "Cuando necesita una pausa corta de un bucle o de un entorno de alto riesgo.",
    steps: [
      "Levante o cambie de habitación si es seguro.",
      "Bebe agua.",
      "Ponga una canción o salga un minuto.",
      "Haga una acción física pequeña: estirarse, lavarse las manos o caminar a otra habitación.",
      "Vuelva al ejercicio de anclaje o a nada con la ola del impulso después de unos minutos.",
    ],
  },
  {
    title: "Revisión para prevenir el retorno al uso",
    bestFor:
      "Cuando planea con anticipación o está notando un patrón.",
    steps: [
      "Nombre el desencadenante o la situación.",
      "Nombre las señales de advertencia temprana.",
      "Elija una acción que compre tiempo.",
      "Identifique a una persona o un lugar que pueda ayudar.",
      "Reduzca el acceso a la sustancia si es seguro y adecuado.",
      "Programe una revisión consigo mismo o con otra persona más adelante.",
    ],
  },
];

export default function CopingSpanishPage() {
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
          href="/coping"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Volver al kit de afrontamiento en inglés
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Kit de afrontamiento
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Ayuda para los próximos minutos
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Elija un ejercicio. No tiene que hacerlo perfectamente. La meta es
              comprar tiempo y hacer la siguiente decisión un poco más segura.
            </p>
          </div>
          <PrintButton />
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
          Si quiere un plan en lugar de un ejercicio
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Un plan de seguridad puede guardar las señales de advertencia, pasos
          de afrontamiento, personas o lugares a los que contactar, razones
          para seguir y pasos de emergencia en un lugar privado.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/safety-plan"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Abrir mi plan de seguridad
          </Link>
          <Link
            href="/resources"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Recursos locales
          </Link>
        </div>
      </section>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Pathlight no guarda sus mensajes ni información personal.
      </p>
    </main>
  );
}