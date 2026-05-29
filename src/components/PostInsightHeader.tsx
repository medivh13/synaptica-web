import type { Post } from "@/src/types/api";
import { formatDateTime, sourceLabel } from "@/src/lib/format";

export function PostInsightHeader({ post }: { post: Post }) {
  const inferredSource = post.permalink?.includes("news.ycombinator.com")
    ? "hackernews"
    : post.source_type;

  return (
    <header className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300/70">
        {sourceLabel(inferredSource)}
      </p>
      <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight text-slate-50 md:text-5xl">
        {post.title}
      </h1>
      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400">
        <span>score {post.score}</span>
        <span>{post.comment_count} comments</span>
        <span>{formatDateTime(post.published_at)}</span>
        {post.permalink ? (
          <a
            href={post.permalink}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-200 hover:text-cyan-100"
          >
            permalink
          </a>
        ) : null}
      </div>
    </header>
  );
}
