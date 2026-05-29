import Link from "next/link";
import type { HotTopic } from "@/src/types/api";
import { formatDateTime, formatScore, sourceLabel } from "@/src/lib/format";

export function HotTopicList({ topics }: { topics: HotTopic[] }) {
  if (topics.length === 0) {
    return <p className="text-sm text-slate-500">No hot topics detected yet.</p>;
  }

  return (
    <div className="divide-y divide-white/10">
      {topics.map((topic) => (
        <Link
          key={topic.post_id}
          href={`/posts/${topic.post_id}`}
          className="block py-4 transition hover:bg-white/[0.03]"
        >
          <div className="flex flex-col gap-2">
            <p className="font-medium leading-6 text-slate-100">{topic.title}</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>{sourceLabel(topic.source_type)}</span>
              <span>{formatDateTime(topic.published_at)}</span>
              <span>{topic.total_analyzed_comments} analyzed comments</span>
              <span>intensity {formatScore(topic.emotional_intensity_score)}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
