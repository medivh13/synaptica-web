export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-300">
      <div className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/70">
          Synaptica
        </p>
        <p className="mt-3 text-lg font-medium text-slate-100">
          Calibrating observatory...
        </p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-2/3 rounded-full bg-cyan-300/80" />
        </div>
      </div>
    </main>
  );
}
