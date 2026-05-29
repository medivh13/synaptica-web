export default function LoadingPostInsight() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-300">
      <div className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/70">
          Post insight
        </p>
        <p className="mt-3 text-lg font-medium text-slate-100">
          Resolving comment field...
        </p>
      </div>
    </main>
  );
}
