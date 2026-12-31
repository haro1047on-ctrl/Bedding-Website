import React from 'react';
import { JOURNAL_ARTICLES } from '../data/mockData';
import { JournalArticle } from '../types';
import { ArrowRight, BookOpen } from 'lucide-react';

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ onSelectArticle }) => {
  return (
    <section className="w-full bg-porcelain py-16 sm:py-24 border-b border-sand-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-sand-border">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-umber font-normal tracking-[-0.015em]">
              Notes on fabric care &amp; rest
            </h2>
          </div>
          <p className="text-xs text-soft-graphite/75 font-grotesque mt-2 sm:mt-0 max-w-sm">
            Care guides, weave comparisons, and practical ways to layer natural bedding.
          </p>
        </div>

        {/* 3-Column Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article 
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Clean Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-oat/20 border border-sand-border rounded-xs mb-4">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover-lift"
                    loading="lazy"
              decoding="async"
                  />
                </div>

                {/* Article Meta (Category + Date + ReadTime) */}
                <div className="flex items-center flex-wrap gap-x-3 text-[11px] text-umber/75 font-grotesque mb-2">
                  <span className="font-medium text-umber">{article.category}</span>
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl text-umber group-hover:text-olive-ink transition-colors font-normal leading-snug">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-soft-graphite/75 font-grotesque mt-2 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              {/* Read Action */}
              <div className="pt-4 mt-4 border-t border-sand-border/60">
                <span className="inline-flex items-center space-x-1.5 text-xs font-grotesque text-olive-ink group-hover:text-umber font-medium">
                  <span>Read essay</span>
                  <ArrowRight className="w-3.5 h-3.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 transition-transform duration-150 ease-loom-out" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
