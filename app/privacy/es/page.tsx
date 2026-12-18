import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacidad | Español",
  description:
    "Cómo Pathlight maneja los mensajes, los planes de seguridad y la información personal.",
  alternates: {
    canonical: "/privacy/es",
    languages: {
      en: "/privacy",
      es: "/privacy/es",
    },
  },
};

export default function PrivacySpanishPage() {
  return (
    <main
      id="main-content"
      lang="es"
      className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6"
    >
      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link
          href="/privacy"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Volver a la página de privacidad en inglés
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Privacidad
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Cómo Pathlight maneja su información
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Última actualización: 2026-12-17.
        </p>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Esta página es una traducción de trabajo. Aún no ha sido revisada por
          personal legal ni por personas con experiencia vivida. No sustituye
          asesoría legal.
        </p>
      </header>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Sin cuentas y sin información personal obligatoria
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Pathlight no le pide nombre, correo electrónico, número de teléfono ni
          cuenta. Puede usar el chat sin identificarse. La app está diseñada para
          personas que quizá no quieran que su uso o situación esté conectado a
          una identidad.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Mensajes del chat
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Los mensajes del chat se mantienen en memoria del servidor mientras
          hay una sesión activa y se pierden cuando el servidor se reinicia. La
          app no ofrece historial ni exportación de mensajes. Si necesita
          conservar algo, use el plan de seguridad o anótelo en un lugar de
          confianza.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Plan de seguridad
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Un plan de seguridad se cifra en su navegador con su contraseña y solo
          se guarda en el almacenamiento local de ese navegador. No se envía a
          Pathlight. Si borra los datos del navegador o usa otro dispositivo, el
          plan guardado no estará disponible. Si olvida la contraseña, el plan
          guardado no se puede recuperar.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Ubicación y recursos locales
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Pathlight no le pide ni guarda su ubicación. La búsqueda de tratamiento
          por código postal abre FindTreatment.gov en una nueva pestaña;
          Pathlight no ve ni guarda el código postal. La información de las
          agencias estatales es datos de referencia estáticos de un directorio
          publicado.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Analítica, publicidad y seguimiento de terceros
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          La app no incluye anuncios con seguimiento ni instrumentación de
          analítica. No vende ni comparte información personal. Los enlaces
          externos, como FindTreatment.gov o 988, están sujetos a las prácticas
          de privacidad de esos servicios.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Registros del servidor y de la infraestructura
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          La aplicación no guarda el contenido del chat. Como cualquier servicio
          web, la infraestructura de alojamiento puede conservar registros
          técnicos como marcas de tiempo de solicitud, direcciones IP o
          diagnósticos de errores. El operador debe configurar y conservar esos
          registros según su propia política. Esta app no recopila
          intencionalmente contenido de mensajes para analítica.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="font-medium text-gray-900 dark:text-gray-100">
          Eliminar información
        </h2>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Para eliminar un plan de seguridad guardado, use la acción de eliminación
          en la página del plan de seguridad o borre los datos de ese sitio en
          su navegador. Las sesiones de chat desaparecen cuando el servidor se
          reinicia. Si necesita certeza, use un dispositivo privado y borre los
          datos del navegador después de usarlo.
        </p>
      </section>

      <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
        <h2 className="font-medium">Ayuda de emergencia</h2>
        <p className="mt-2">
          Si usted o alguien está en peligro inmediato, llame al 911 o a su
          número de emergencia local. En Estados Unidos, llame o envíe un mensaje
          de texto al 988 para apoyo de crisis 24/7. Las protecciones de
          privacidad no reemplazan los servicios de emergencia.
        </p>
      </section>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Esta página es información general, no asesoría legal. Para el estado de
        revisión de contenidos, vea{" "}
        <Link
          href="/content"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Estado de revisión de contenidos
        </Link>
        .
      </p>
    </main>
  );
}