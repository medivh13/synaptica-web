"use client";

import Link from "next/link";

export default function PostInsightError({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-300">
      <div className="w-full max-w-lg rounded-lg border border-red-400/20 bg-red-950/20 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-red-200/80">
          Insight unavailable
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-50">
          Could not load this post
        </h1>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-cyan-300 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
          >
            Retry
          </button>
          <Link
            href="/"
            className="rounded-md border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
