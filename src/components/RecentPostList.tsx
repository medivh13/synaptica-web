import Link from "next/link";
import type { AnalyzedPost } from "@/src/types/api";
import { formatDateTime, formatScore, sourceLabel } from "@/src/lib/format";

export function RecentPostList({ posts }: { posts: AnalyzedPost[] }) {
  if (posts.length === 0) {
    return <p className="text-sm text-slate-500">No analyzed posts yet.</p>;
  }

  return (
    <div className="divide-y divide-white/10">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          className="block py-4 transition hover:bg-white/[0.03]"
        >
          <p className="font-medium leading-6 text-slate-100">{post.title}</p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>{sourceLabel(post.source_type)}</span>
            <span>{formatDateTime(post.published_at)}</span>
            <span>{post.emotion_label}</span>
            <span>sentiment {formatScore(post.sentiment_score)}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
