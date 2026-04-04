/**
 * Articles API Service
 *
 * 目前使用 mock data，之後串接 Notion API 時只需要修改這個檔案：
 *
 * ── Notion 串接方案 ──────────────────────────────────────────────
 * 1. 在 Notion 建立 Database，欄位設計如下：
 *    - Title (title)       → article.title
 *    - Excerpt (rich_text) → article.excerpt
 *    - Category (select)   → article.category
 *    - Tags (multi_select) → article.tags
 *    - Published (date)    → article.publishedAt
 *    - Cover (files)       → article.coverImage
 *    - Featured (checkbox) → article.featured
 *    - Slug (rich_text)    → article.slug
 *
 * 2. 建立 Vercel Edge Function `/api/articles`：
 *    - 從環境變數讀取 NOTION_TOKEN、NOTION_DATABASE_ID
 *    - 呼叫 Notion API：POST https://api.notion.com/v1/databases/{id}/query
 *    - 轉換 Notion response 為 Article[] 格式後回傳
 *
 * 3. 把下面的 getArticles 改成：
 *    const res = await fetch('/api/articles')
 *    return res.json()
 * ────────────────────────────────────────────────────────────────
 */

import { mockArticles } from '../data/mockArticles';
import type { Article, ArticleFilters, ArticlesApiResponse } from '../types';

const SIMULATED_DELAY = 400;

function filterArticles(articles: Article[], filters: ArticleFilters): Article[] {
  return articles.filter((a) => {
    if (filters.category && filters.category !== 'All' && a.category !== filters.category) {
      return false;
    }
    if (filters.tag && !a.tags.includes(filters.tag)) {
      return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });
}

export async function getArticles(filters: ArticleFilters = {}): Promise<ArticlesApiResponse> {
  // Simulated network delay — remove when using real API
  await new Promise((r) => setTimeout(r, SIMULATED_DELAY));

  const filtered = filterArticles(mockArticles, filters);
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return {
    articles: sorted,
    total: sorted.length,
    hasMore: false,
  };
}

export async function getFeaturedArticles(): Promise<Article[]> {
  await new Promise((r) => setTimeout(r, SIMULATED_DELAY));
  return mockArticles.filter((a) => a.featured);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  await new Promise((r) => setTimeout(r, SIMULATED_DELAY));
  return mockArticles.find((a) => a.slug === slug) ?? null;
}

export function getAllCategories(): string[] {
  return ['All', ...Array.from(new Set(mockArticles.map((a) => a.category)))];
}

export function getAllTags(): string[] {
  return Array.from(new Set(mockArticles.flatMap((a) => a.tags))).sort();
}
