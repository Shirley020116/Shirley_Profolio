export type ArticleCategory = 'Frontend' | 'UI/UX' | 'Backend' | 'Career' | 'Life' | 'Tools';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  /** 封面圖 URL */
  coverImage?: string;
  category: ArticleCategory;
  tags: string[];
  publishedAt: string; // ISO date string
  readingTime: number; // minutes
  /** 是否置頂精選 */
  featured?: boolean;
  /** 外部連結（如 Medium、Notion 分享頁），若有則點擊跳外部 */
  externalUrl?: string;
  /** Notion page ID（串接 Notion 時使用） */
  notionId?: string;
  slug: string;
}

export interface ArticlesApiResponse {
  articles: Article[];
  total: number;
  hasMore: boolean;
}

export interface ArticleFilters {
  category?: ArticleCategory | 'All';
  tag?: string;
  search?: string;
}
