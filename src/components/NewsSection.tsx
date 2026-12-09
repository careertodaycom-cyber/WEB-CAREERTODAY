import { BookOpen, Clock, Edit3, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  ARTICLE_CATEGORIES,
  CATEGORY_LABELS,
  UI_COPY,
  localizeArticle,
} from '../data/translations';
import type { ArticleCategory, ArticleItem, Language } from '../types';

interface NewsSectionProps {
  lang: Language;
  articles: ArticleItem[];
  onSelectArticle: (article: ArticleItem) => void;
  onViewAllNews?: () => void;
  isAdmin: boolean;
  onOpenNewArticle: () => void;
  onEditArticle: (article: ArticleItem) => void;
  onDeleteArticle: (article: ArticleItem) => void;
}

export function NewsSection({
  lang,
  articles,
  onSelectArticle,
  onViewAllNews,
  isAdmin,
  onOpenNewArticle,
  onEditArticle,
  onDeleteArticle,
}: NewsSectionProps) {
  const copy = UI_COPY[lang];
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [brokenImage, setBrokenImage] = useState<Record<string, boolean>>({});

  const visibleArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const activeHeading =
    selectedCategory === 'all'
      ? lang === 'vi'
        ? 'Tin tức'
        : 'News'
      : CATEGORY_LABELS[selectedCategory][lang];

  return (
    <section id="news" className="bg-white border-b border-slate-200 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Page Title + Admin Post Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {copy.news_title}
          </h2>

          {isAdmin && (
            <button
              type="button"
              onClick={onOpenNewArticle}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg transition-colors whitespace-nowrap w-fit cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{copy.btn_post_news}</span>
            </button>
          )}
        </div>

        {/* Sub-bar with Red Vertical Marker + Category Heading + See More */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-1 h-5 bg-[#D71920] rounded-xs shrink-0"
            />
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {activeHeading}
            </h3>
          </div>

          {onViewAllNews && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                onViewAllNews();
              }}
              className="text-sm font-bold text-[#D71920] hover:text-[#B31218] hover:underline transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'vi' ? 'Xem thêm' : 'View more'}
            </button>
          )}
        </div>

        {/* Interactive Category Tabs */}
        {articles.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-50 rounded-lg border border-slate-200 w-fit max-w-full mb-8">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#D71920] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'vi' ? 'Tất cả' : 'All'}
            </button>
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#D71920] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {CATEGORY_LABELS[cat][lang]}
              </button>
            ))}
          </div>
        )}

        {visibleArticles.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-2 gap-2 p-2 bg-slate-100">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-900">
                {!brokenImage.empty_1 ? (
                  <img
                    src="/src/assets/images/blog_leadership_seminar_1796637321857.jpg"
                    alt="CareerToday HR Roundtable"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImage((prev) => ({ ...prev, empty_1: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-[#005F8C] text-slate-200 p-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                )}
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-900">
                {!brokenImage.empty_2 ? (
                  <img
                    src="/src/assets/images/blog_hr_insights_1796636105670.jpg"
                    alt="CareerToday HR Publications"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImage((prev) => ({ ...prev, empty_2: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-[#005F8C] text-slate-200 p-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                {lang === 'vi'
                  ? 'Cập nhật thị trường nhân sự & quản trị lãnh đạo'
                  : 'Executive Talent & HR Leadership Briefings'}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.news_empty}
              </p>
              {isAdmin && (
                <div>
                  <button
                    type="button"
                    onClick={onOpenNewArticle}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{copy.btn_post_news}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleArticles.map((art) => {
              const localized = localizeArticle(art, lang);
              return (
                <article
                  key={art.id}
                  onClick={() => onSelectArticle(art)}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#D71920] p-4 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-14px_rgba(15,23,42,0.18)] cursor-pointer group"
                >
                  <div>
                    <div className="aspect-[16/9] rounded-xl bg-slate-100 overflow-hidden mb-4">
                      {art.imageUrl && !brokenImage[art.id] ? (
                        <img
                          src={art.imageUrl}
                          alt={localized.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImage((prev) => ({ ...prev, [art.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-[#005F8C] text-slate-200 p-6">
                          <BookOpen className="w-8 h-8 mb-2" />
                          <span className="text-xs font-semibold">{localized.category}</span>
                        </div>
                      )}
                    </div>

                    <h4 className="font-display text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-[#D71920] transition-colors leading-snug line-clamp-2">
                      {localized.title}
                    </h4>

                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mt-2.5">
                      {localized.summary}
                    </p>
                  </div>

                  <div>
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="inline-block px-2.5 py-1 text-xs font-semibold text-[#D71920] bg-red-50 rounded-md truncate max-w-[60%]">
                        {localized.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 tabular-nums shrink-0">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{art.publishedDate}</span>
                      </span>
                    </div>

                    {isAdmin && (
                      <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditArticle(art);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#007DB7] bg-white border border-[#007DB7]/30 hover:bg-blue-50 rounded-lg cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{lang === 'vi' ? 'Sửa' : 'Edit'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteArticle(art);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#D71920] bg-white border border-[#D71920]/30 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{lang === 'vi' ? 'Xóa' : 'Delete'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
