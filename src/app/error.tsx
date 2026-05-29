"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-300">
      <div className="w-full max-w-lg rounded-lg border border-red-400/20 bg-red-950/20 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-red-200/80">
          Observatory offline
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-50">
          Could not load dashboard data
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Check that the Go API is running and that NEXT_PUBLIC_API_BASE_URL
          points to it.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 rounded-md bg-cyan-300 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
