"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import type { TooltipContentProps } from "recharts/types/component/Tooltip";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import type { EmotionDistribution } from "@/src/types/api";

const emotionColors: Record<keyof EmotionDistribution, string> = {
  joy: "#22d3ee",
  fear: "#818cf8",
  anger: "#fb7185",
  sadness: "#60a5fa",
  disgust: "#34d399",
  surprise: "#fbbf24",
  neutral: "#94a3b8",
};

const emotionOrder: Array<keyof EmotionDistribution> = [
  "joy",
  "fear",
  "anger",
  "sadness",
  "disgust",
  "surprise",
  "neutral",
];

type DistributionDatum = {
  name: string;
  value: number;
  color: string;
};

function DistributionTooltip({
  active,
  payload,
}: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) {
    return null;
  }

  const entry = payload[0];

  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/95 px-3 py-2 shadow-2xl shadow-black/30">
      <div className="flex items-center gap-3 text-xs">
        <span style={{ color: entry.color }}>{entry.name}</span>
        <span className="font-mono text-slate-100">
          {String(entry.value ?? "")}
        </span>
      </div>
    </div>
  );
}

export function EmotionDistributionChart({
  distribution,
}: {
  distribution: EmotionDistribution;
}) {
  const data: DistributionDatum[] = emotionOrder
    .map((emotion) => ({
      name: emotion,
      value: distribution[emotion],
      color: emotionColors[emotion],
    }))
    .filter((datum) => datum.value > 0);

  if (data.length === 0) {
    return <p className="text-sm text-slate-500">No emotion distribution yet.</p>;
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="54%"
            outerRadius="82%"
            paddingAngle={3}
            stroke="#020617"
            strokeWidth={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={(props) => <DistributionTooltip {...props} />} />
          <Legend
            iconType="circle"
            formatter={(value: string) => (
              <span className="capitalize text-slate-300">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
