"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipContentProps } from "recharts/types/component/Tooltip";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import type { EmotionTimelineBucket } from "@/src/types/api";

const emotionSeries = [
  { key: "joy_count", label: "Joy", color: "#22d3ee" },
  { key: "fear_count", label: "Fear", color: "#818cf8" },
  { key: "anger_count", label: "Anger", color: "#fb7185" },
  { key: "neutral_count", label: "Neutral", color: "#94a3b8" },
] as const;

type ChartBucket = EmotionTimelineBucket & {
  label: string;
};

function formatBucketLabel(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
  }).format(new Date(value));
}

function TimelineTooltip({
  active,
  label,
  payload,
}: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/95 px-3 py-2 shadow-2xl shadow-black/30">
      <p className="mb-2 text-xs font-medium text-slate-300">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={String(entry.dataKey)}
            className="flex items-center justify-between gap-6 text-xs"
          >
            <span style={{ color: entry.color }}>{entry.name}</span>
            <span className="font-mono text-slate-100">
              {String(entry.value ?? "")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmotionTimelineChart({
  buckets,
}: {
  buckets: EmotionTimelineBucket[];
}) {
  if (buckets.length === 0) {
    return <p className="text-sm text-slate-500">No timeline data yet.</p>;
  }

  const data: ChartBucket[] = buckets.map((bucket) => ({
    ...bucket,
    label: formatBucketLabel(bucket.bucket_start),
  }));

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 8, left: -24, bottom: 0 }}>
          <defs>
            {emotionSeries.map((series) => (
              <linearGradient
                key={series.key}
                id={`gradient-${series.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor={series.color} stopOpacity={0.35} />
                <stop offset="95%" stopColor={series.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            minTickGap={20}
          />
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 11 }}
          />
          <Tooltip
            content={(props) => <TimelineTooltip {...props} />}
            cursor={{ stroke: "#22d3ee", strokeOpacity: 0.25 }}
          />
          {emotionSeries.map((series) => (
            <Area
              key={series.key}
              type="monotone"
              dataKey={series.key}
              name={series.label}
              stroke={series.color}
              strokeWidth={2}
              fill={`url(#gradient-${series.key})`}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
