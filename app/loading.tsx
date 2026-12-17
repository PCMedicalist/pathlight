export default function Loading() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center p-4 sm:p-6"
    >
      <div className="fade-up flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Loading Pathlight…
        </span>
      </div>
    </main>
  );
}
