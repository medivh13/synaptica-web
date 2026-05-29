import type { AnalyzedComment } from "@/src/types/api";
import { formatDateTime, formatScore } from "@/src/lib/format";
import { cleanCommentText } from "@/src/lib/text";

export function RecentCommentList({
  comments,
}: {
  comments: AnalyzedComment[];
}) {
  if (comments.length === 0) {
    return <p className="text-sm text-slate-500">No analyzed comments yet.</p>;
  }

  return (
    <div className="divide-y divide-white/10">
      {comments.map((comment) => (
        <article key={comment.id} className="py-4">
          <p className="line-clamp-3 text-sm leading-6 text-slate-300">
            {cleanCommentText(comment.body)}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>{comment.author_name ?? "unknown"}</span>
            <span>{formatDateTime(comment.published_at)}</span>
            <span>{comment.emotion_label}</span>
            <span>tox {formatScore(comment.toxicity_score)}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
