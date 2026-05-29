import { HotTopicList } from "@/src/components/HotTopicList";
import { MetricCard } from "@/src/components/MetricCard";
import { RecentCommentList } from "@/src/components/RecentCommentList";
import { RecentPostList } from "@/src/components/RecentPostList";
import { SectionCard } from "@/src/components/SectionCard";
import { TrendingKeywordList } from "@/src/components/TrendingKeywordList";
import { EmotionDistributionChart } from "@/src/components/charts/EmotionDistributionChart";
import { EmotionTimelineChart } from "@/src/components/charts/EmotionTimelineChart";
import { formatNumber, formatScore } from "@/src/lib/format";
import { getDashboardOverview } from "@/src/lib/api";

export default async function Home() {
  const overview = await getDashboardOverview();
  const summary = overview.summary;
  const timeline = overview.timeline ?? overview.emotion_timeline ?? [];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_34%),linear-gradient(180deg,#020617,#0f172a_58%,#020617)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="py-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-cyan-300/70">
            Synaptica
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
                Emotional Drift Observatory
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
                Live signals from public tech discourse, compressed into
                emotional movement, topic pressure, and cognitive load.
              </p>
            </div>
            <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
              Source: Hacker News
            </div>
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <MetricCard label="Total items" value={formatNumber(summary.total_items)} />
          <MetricCard
            label="Sentiment"
            value={formatScore(summary.avg_sentiment_score)}
          />
          <MetricCard
            label="Toxicity"
            value={formatScore(summary.avg_toxicity_score)}
          />
          <MetricCard
            label="Cognitive load"
            value={formatScore(summary.avg_cognitive_load_score)}
          />
          <MetricCard
            label="Dominant emotion"
            value={summary.dominant_emotion}
          />
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <SectionCard title="Emotion Distribution" eyebrow="Global summary">
            <EmotionDistributionChart distribution={summary.emotion_distribution} />
          </SectionCard>
          <SectionCard title="Trending Keywords" eyebrow="Activity weighted">
            <TrendingKeywordList keywords={overview.trending_keywords} />
          </SectionCard>
        </div>

        {timeline.length > 0 ? (
          <SectionCard title="Emotion Timeline" eyebrow="Global drift">
            <EmotionTimelineChart buckets={timeline} />
          </SectionCard>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="Hot Topics" eyebrow="Emotional intensity">
            <HotTopicList topics={overview.hot_topics} />
          </SectionCard>
          <SectionCard title="Recent Analyzed Posts" eyebrow="Latest signals">
            <RecentPostList posts={overview.recent_posts} />
          </SectionCard>
        </div>

        <SectionCard title="Recent Analyzed Comments" eyebrow="Ground-level discourse">
          <RecentCommentList comments={overview.recent_comments} />
        </SectionCard>
      </div>
    </main>
  );
}
