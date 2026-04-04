"use client";

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

import { ArticleCard } from './components';
import { getArticles, getAllCategories } from './services/articlesApi';
import type { Article, ArticleFilters, ArticleCategory } from './types';

// ── Skeleton ─────────────────────────────────────────────────────

function ArticleSkeleton() {
  return (
    <div className="py-5 animate-pulse">
      <div className="flex gap-5">
        <div className="w-24 h-24 bg-white/40 rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-3 py-1">
          <div className="h-3 w-20 bg-white/60 rounded-full" />
          <div className="h-5 w-full bg-white/50 rounded-full" />
          <div className="h-4 w-3/4 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ── Featured Article ──────────────────────────────────────────────

function FeaturedArticle({ article }: { article: Article }) {
  const handleClick = () => {
    if (article.externalUrl) window.open(article.externalUrl, '_blank', 'noopener,noreferrer');
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleClick}
      className="group cursor-pointer mb-14"
    >
      {/* 大图 */}
      {article.coverImage && (
        <motion.div
          className="relative w-full aspect-[16/9] mb-7 overflow-hidden rounded-3xl"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
        </motion.div>
      )}

      {/* 内容 */}
      <div className="max-w-2xl">
        <span className="text-sm font-light tracking-wider text-slate-400">
          {article.category}
        </span>

        <h2 className="mt-3 text-3xl md:text-4xl font-extralight tracking-tight text-slate-800 leading-tight">
          {article.title}
        </h2>

        <p className="mt-4 text-lg font-light text-slate-500 leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center gap-4 text-sm font-light text-slate-400">
          <span>{formatDate(article.publishedAt)}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span>{article.readingTime} min read</span>
        </div>
      </div>
    </motion.article>
  );
}

// ── Main Page ─────────────────────────────────────────────────────

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ArticleFilters>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const categories = useMemo(() => getAllCategories(), []);

  useEffect(() => {
    setLoading(true);
    getArticles(filters)
      .then(({ articles }) => setArticles(articles))
      .finally(() => setLoading(false));
  }, [filters]);

  const activeCategory = filters.category ?? 'All';
  const isFiltered = !!(filters.search || filters.category);
  const featured = isFiltered ? null : articles.find((a) => a.featured);
  const rest = isFiltered ? articles : articles.filter((a) => !a.featured);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <h1 className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-5xl md:text-6xl font-extralight tracking-tighter text-transparent">
            Articles
          </h1>
          <p className="mt-3 text-lg font-light text-slate-500">
            Thoughts on frontend, design & building for the web
          </p>
        </motion.header>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-between gap-3 mb-10"
        >
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  onClick={() =>
                    setFilters({
                      ...filters,
                      category: cat === 'All' ? undefined : (cat as ArticleCategory),
                    })
                  }
                  whileTap={{ scale: 0.97 }}
                  className={`flex-shrink-0 px-4 py-2 text-sm font-light rounded-full transition-all duration-200 focus:outline-none focus:ring-0
                    ${isActive
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700'
                    }`}
                >
                  {cat}
                  {cat === 'All' && (
                    <span className={`ml-1.5 text-xs ${isActive ? 'text-white/60' : 'text-slate-400'}`}>
                      {articles.length}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Search */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  key="search-input"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 160, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  type="text"
                  placeholder="Search…"
                  value={filters.search ?? ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFilters({ ...filters, search: e.target.value || undefined })
                  }
                  autoFocus
                  className="px-4 py-2 text-sm font-light text-slate-700
                    placeholder:text-slate-400 focus:outline-none focus:ring-0 transition-colors
                    bg-slate-100 hover:bg-slate-200 rounded-full"
                />
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => {
                if (searchOpen && filters.search) {
                  setFilters({ ...filters, search: undefined });
                }
                setSearchOpen(!searchOpen);
              }}
              whileTap={{ scale: 0.95 }}
              className={`relative p-2.5 rounded-full transition-all duration-200 focus:outline-none focus:ring-0
                ${searchOpen || filters.search
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700'
                }`}
            >
              {searchOpen ? <X size={15} /> : <Search size={15} />}
            </motion.button>
          </div>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div>
            <ArticleSkeleton />
            <ArticleSkeleton />
            <ArticleSkeleton />
          </div>
        )}

        {/* Content */}
        {!loading && (
          <AnimatePresence mode="wait">
            {articles.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <p className="text-slate-400 font-light mb-3">No articles found</p>
                <button
                  onClick={() => {
                    setFilters({});
                    setSearchOpen(false);
                  }}
                  className="text-sm font-light bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent hover:opacity-70 transition-opacity"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Featured */}
                {featured && <FeaturedArticle article={featured} />}

                {/* Divider */}
                {featured && rest.length > 0 && (
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-xs font-light uppercase tracking-widest text-slate-400">
                      All Posts
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-slate-200/60 to-transparent" />
                  </div>
                )}

                {/* Article List */}
                <div>
                  {rest.map((article, i) => (
                    <ArticleCard key={article.id} article={article} index={i} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
