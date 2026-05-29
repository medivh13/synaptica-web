import { RecentCommentList } from "@/src/components/RecentCommentList";
import type { AnalyzedComment } from "@/src/types/api";

export function AnalyzedCommentList({
  comments,
}: {
  comments: AnalyzedComment[];
}) {
  return <RecentCommentList comments={comments} />;
}
