import { MetricCard } from "@/src/components/MetricCard";

type InsightMetricCardProps = {
  label: string;
  value: string | number;
  detail?: string;
};

export function InsightMetricCard(props: InsightMetricCardProps) {
  return <MetricCard {...props} />;
}
