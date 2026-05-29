import type { EmotionDistribution as EmotionDistributionType } from "@/src/types/api";
import { formatNumber } from "@/src/lib/format";

const emotions: Array<keyof EmotionDistributionType> = [
  "joy",
  "fear",
  "anger",
  "sadness",
  "disgust",
  "surprise",
  "neutral",
];

export function EmotionDistribution({
  distribution,
}: {
  distribution: EmotionDistributionType;
}) {
  const max = Math.max(...emotions.map((emotion) => distribution[emotion]), 1);

  return (
    <div className="space-y-3">
      {emotions.map((emotion) => {
        const value = distribution[emotion];
        const width = `${Math.max((value / max) * 100, value > 0 ? 6 : 1)}%`;

        return (
          <div key={emotion}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="capitalize text-slate-300">{emotion}</span>
              <span className="font-mono text-slate-500">{formatNumber(value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-300/80"
                style={{ width }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
