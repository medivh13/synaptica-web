export type ApiResponse<T> = {
  data: T;
};

export type EmotionDistribution = {
  anger: number;
  fear: number;
  joy: number;
  sadness: number;
  disgust: number;
  surprise: number;
  neutral: number;
};

export type EmotionSummary = {
  total_items: number;
  avg_sentiment_score: number;
  avg_toxicity_score: number;
  avg_cognitive_load_score: number;
  dominant_emotion: string;
  emotion_distribution: EmotionDistribution;
};

export type EmotionTimelineBucket = {
  bucket_start: string;
  bucket_end: string;
  total_items: number;
  avg_sentiment_score: number;
  avg_toxicity_score: number;
  avg_cognitive_load_score: number;
  anger_count: number;
  fear_count: number;
  joy_count: number;
  sadness_count: number;
  disgust_count: number;
  surprise_count: number;
  neutral_count: number;
};

export type TrendingKeyword = {
  keyword_id: string;
  keyword: string;
  mention_count: number;
  avg_sentiment_score: number;
  avg_toxicity_score: number;
  avg_cognitive_load_score: number;
  dominant_emotion: string;
  trend_score: number;
};

export type HotTopic = {
  post_id: string;
  title: string;
  source_type: string;
  score: number;
  comment_count: number;
  published_at: string;
  permalink?: string;
  total_analyzed_comments: number;
  dominant_emotion: string;
  avg_sentiment_score: number;
  avg_toxicity_score: number;
  avg_cognitive_load_score: number;
  emotional_intensity_score: number;
};

export type AnalyzedPost = {
  id: string;
  title: string;
  source_type: string;
  score: number;
  comment_count: number;
  published_at: string;
  permalink?: string;
  sentiment_label: string;
  sentiment_score: number;
  emotion_label: string;
  emotion_score: number;
  toxicity_score: number;
  cognitive_load_score: number;
  analyzed_at: string;
};

export type AnalyzedComment = {
  id: string;
  post_id: string;
  post_title: string;
  source_type: string;
  author_name?: string;
  body: string;
  depth: number;
  published_at: string;
  sentiment_label: string;
  sentiment_score: number;
  emotion_label: string;
  emotion_score: number;
  toxicity_score: number;
  cognitive_load_score: number;
  analyzed_at: string;
};

export type Post = {
  id: string;
  source_id: string;
  source_type?: string;
  subreddit_id: string;
  external_id: string;
  title: string;
  body?: string;
  author_name?: string;
  score: number;
  upvote_ratio?: number;
  comment_count: number;
  permalink?: string;
  url?: string;
  published_at: string;
  ingested_at: string;
  updated_at: string;
};

export type DashboardOverview = {
  summary: EmotionSummary;
  timeline?: EmotionTimelineBucket[];
  emotion_timeline?: EmotionTimelineBucket[];
  trending_keywords: TrendingKeyword[];
  hot_topics: HotTopic[];
  recent_posts: AnalyzedPost[];
  recent_comments: AnalyzedComment[];
};

export type PostInsight = {
  post: Post;
  comment_summary: EmotionSummary;
  comment_timeline: EmotionTimelineBucket[];
  top_comments: AnalyzedComment[];
};

export type PostInsightResponse = ApiResponse<PostInsight>;
