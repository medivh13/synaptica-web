import Link from "next/link";
import { AnalyzedCommentList } from "@/src/components/AnalyzedCommentList";
import { InsightMetricCard } from "@/src/components/InsightMetricCard";
import { PostInsightHeader } from "@/src/components/PostInsightHeader";
import { SectionCard } from "@/src/components/SectionCard";
import { EmotionDistributionChart } from "@/src/components/charts/EmotionDistributionChart";
import { EmotionTimelineChart } from "@/src/components/charts/EmotionTimelineChart";
import { formatNumber, formatScore } from "@/src/lib/format";
import { getPostInsight } from "@/src/lib/api";

export default async function PostInsightPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const insight = await getPostInsight(id);
  const summary = insight.comment_summary;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_34%),linear-gradient(180deg,#020617,#0f172a_58%,#020617)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <Link href="/" className="text-sm text-cyan-200 hover:text-cyan-100">
          Back to observatory
        </Link>

        <PostInsightHeader post={insight.post} />

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <InsightMetricCard
            label="Analyzed comments"
            value={formatNumber(summary.total_items)}
          />
          <InsightMetricCard
            label="Sentiment"
            value={formatScore(summary.avg_sentiment_score)}
          />
          <InsightMetricCard
            label="Toxicity"
            value={formatScore(summary.avg_toxicity_score)}
          />
          <InsightMetricCard
            label="Cognitive load"
            value={formatScore(summary.avg_cognitive_load_score)}
          />
          <InsightMetricCard
            label="Dominant emotion"
            value={summary.dominant_emotion}
          />
        </section>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionCard title="Comment Emotion Summary" eyebrow="Post-local signal">
            <EmotionDistributionChart distribution={summary.emotion_distribution} />
          </SectionCard>
          <SectionCard title="Emotion Timeline" eyebrow="Comment drift">
            <EmotionTimelineChart buckets={insight.comment_timeline} />
          </SectionCard>
        </div>

        <SectionCard title="Top Analyzed Comments" eyebrow="Latest sample">
          <AnalyzedCommentList comments={insight.top_comments} />
        </SectionCard>
      </div>
    </main>
  );
}
