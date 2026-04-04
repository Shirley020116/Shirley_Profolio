"use client";

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Article } from '../types';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

interface ArticleCardProps {
  article: Article;
  index?: number;
}

export function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  const handleClick = () => {
    if (article.externalUrl) window.open(article.externalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleClick}
      whileTap={{ scale: 0.99 }}
      className="group flex justify-between gap-5 py-6 cursor-pointer"
    >
      {/* Text content - Left side */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-light tracking-wider text-slate-400">
            {article.category}
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-xs font-light text-slate-400">
            {formatDate(article.publishedAt)}
          </span>
        </div>

        <h3 className="inline-flex items-center gap-1.5 text-lg font-light text-slate-800 leading-snug group-hover:text-slate-600 transition-colors duration-300">
          {article.featured && (
            <Star size={16} className="fill-current text-amber-400 flex-shrink-0" />
          )}
          <span className="line-clamp-2">{article.title}</span>
        </h3>

        <p className="mt-1.5 text-sm font-light text-slate-400 leading-relaxed line-clamp-1 hidden sm:block">
          {article.excerpt}
        </p>

        <div className="mt-2 text-xs font-light text-slate-400">
          {article.readingTime} min read
        </div>
      </div>

      {/* Thumbnail - Right side */}
      {article.coverImage && (
        <motion.div
          className="flex-shrink-0 w-24 h-24 overflow-hidden rounded"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}
    </motion.article>
  );
}
