export function formatScore(value: number) {
  return value.toFixed(2);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function sourceLabel(value?: string) {
  if (value === "hackernews") {
    return "Hacker News";
  }
  if (value === "reddit") {
    return "Reddit";
  }
  return value ?? "Unknown source";
}
