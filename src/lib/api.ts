import type { ApiResponse, DashboardOverview, PostInsight } from "@/src/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:8080";

async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as ApiResponse<T>;
  return payload.data;
}

export function getDashboardOverview() {
  return apiGet<DashboardOverview>(
    "/api/v1/dashboard/overview?source=hackernews&limit=5",
  );
}

export function getPostInsight(postId: string) {
  return apiGet<PostInsight>(
    `/api/v1/insights/posts/${encodeURIComponent(postId)}`,
  );
}
