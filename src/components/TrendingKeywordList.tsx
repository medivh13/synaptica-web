import type { TrendingKeyword } from "@/src/types/api";
import { formatNumber, formatScore } from "@/src/lib/format";

export function TrendingKeywordList({
  keywords,
}: {
  keywords: TrendingKeyword[];
}) {
  if (keywords.length === 0) {
    return <p className="text-sm text-slate-500">No tracked keywords yet.</p>;
  }

  return (
    <div className="divide-y divide-white/10">
      {keywords.map((keyword) => (
        <div
          key={keyword.keyword_id}
          className="grid gap-3 py-4 sm:grid-cols-[1fr_auto]"
        >
          <div>
            <p className="font-medium text-slate-100">{keyword.keyword}</p>
            <p className="mt-1 text-sm text-slate-500">
              {formatNumber(keyword.mention_count)} mentions ·{" "}
              {keyword.dominant_emotion}
            </p>
          </div>
          <div className="font-mono text-sm text-cyan-200">
            {formatScore(keyword.trend_score)}
          </div>
        </div>
      ))}
    </div>
  );
}
