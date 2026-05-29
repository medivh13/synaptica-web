import type { EmotionTimelineBucket } from "@/src/types/api";
import { formatDateTime, formatScore } from "@/src/lib/format";

export function EmotionTimeline({ buckets }: { buckets: EmotionTimelineBucket[] }) {
  if (buckets.length === 0) {
    return <p className="text-sm text-slate-500">No timeline data yet.</p>;
  }

  const maxItems = Math.max(...buckets.map((bucket) => bucket.total_items), 1);

  return (
    <div className="space-y-4">
      {buckets.map((bucket) => {
        const width = `${Math.max((bucket.total_items / maxItems) * 100, 6)}%`;

        return (
          <div key={bucket.bucket_start} className="space-y-2">
            <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
              <span>{formatDateTime(bucket.bucket_start)}</span>
              <span className="font-mono">
                {bucket.total_items} items · sentiment{" "}
                {formatScore(bucket.avg_sentiment_score)}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-300"
                style={{ width }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
