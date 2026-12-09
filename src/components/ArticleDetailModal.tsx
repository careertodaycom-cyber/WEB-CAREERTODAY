import {
  Banknote,
  BookOpen,
  Briefcase,
  Check,
  ChevronLeft,
  Clock,
  Edit3,
  Link2,
  MapPin,
  Share2,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { localizeArticle, localizeJob } from '../data/translations';
import type { ArticleItem, JobItem, Language } from '../types';
import { renderRichContent } from '../utils/formatting';

interface ArticleDetailViewProps {
  article: ArticleItem;
  allArticles: ArticleItem[];
  latestJobs: JobItem[];
  lang: Language;
  onBack: () => void;
  onSelectArticle: (article: ArticleItem) => void;
  onSelectJob: (job: JobItem) => void;
  onViewAllJobs: () => void;
  onViewAllNews: () => void;
  isAdmin: boolean;
  onEditArticle: (article: ArticleItem) => void;
  onDeleteArticle: (article: ArticleItem) => void;
}

export function ArticleDetailView({
  article,
  allArticles,
  latestJobs,
  lang,
  onBack,
  onSelectArticle,
  onSelectJob,
  onViewAllJobs,
  onViewAllNews,
  isAdmin,
  onEditArticle,
  onDeleteArticle,
}: ArticleDetailViewProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  const item = localizeArticle(article, lang);
  const otherArticles = allArticles.filter((a) => a.id !== article.id);
  const relatedArticles = otherArticles.slice(0, 4);
  const mostViewedArticles = (otherArticles.length > 0 ? otherArticles : allArticles).slice(0, 5);
  const sidebarJobs = latestJobs.slice(0, 5);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://careertoday.com.vn';
  const encodedShareUrl = encodeURIComponent(shareUrl);

  const handleCopyShareLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2200);
      }
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <section className="bg-white border-b border-slate-200 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation & Admin Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#D71920] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Quay lại' : 'Back'}</span>
          </button>

          {isAdmin && !article.isSample && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onEditArticle(article)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#007DB7] bg-white border border-[#007DB7]/30 hover:bg-blue-50 rounded-lg cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Chỉnh sửa bài viết' : 'Edit Article'}</span>
              </button>
              <button
                type="button"
                onClick={() => onDeleteArticle(article)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#D71920] bg-white border border-[#D71920]/30 hover:bg-red-50 rounded-lg cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Xóa bài' : 'Delete'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Main Column (8 cols) */}
          <article className="lg:col-span-8 space-y-6">
            <header className="space-y-3 pb-5 border-b border-slate-200">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight text-balance">
                {item.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{article.publishedDate}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#D71920]">{item.category}</span>
              </div>
            </header>

            {article.imageUrl && !brokenImages[article.id] && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={article.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [article.id]: true }))
                  }
                  className="w-full max-h-[460px] object-cover"
                />
              </div>
            )}

            {item.summary && (
              <p className="text-base sm:text-[17px] font-medium text-slate-700 leading-relaxed">
                {item.summary}
              </p>
            )}

            <div className="text-[15px] sm:text-base text-slate-800 leading-relaxed">
              {renderRichContent(item.content)}
            </div>

            {/* Share & Attribution Footer */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                  <Share2 className="w-4 h-4" />
                  <span>{lang === 'vi' ? 'Chia sẻ' : 'Share'}</span>
                </span>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedShareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-[#1877F2] text-white flex items-center justify-center text-xs font-extrabold transition-colors"
                >
                  f
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedShareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-[#007DB7] text-white flex items-center justify-center text-xs font-extrabold transition-colors"
                >
                  in
                </a>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  aria-label={lang === 'vi' ? 'Sao chép liên kết' : 'Copy link'}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="text-sm italic font-semibold text-slate-800">
                {lang === 'vi'
                  ? 'Được tạo bởi: CareerToday Group'
                  : 'Created by: CareerToday Group'}
              </div>
            </div>

            {/* Related News 2-Column Section */}
            {relatedArticles.length > 0 && (
              <div className="pt-8 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    {lang === 'vi' ? 'Tin tức' : 'More Insights'}
                  </h2>

                  <button
                    type="button"
                    onClick={onViewAllNews}
                    className="text-sm font-bold text-[#D71920] hover:underline cursor-pointer"
                  >
                    {lang === 'vi' ? 'Xem tất cả' : 'View all'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedArticles.map((rel) => {
                    const loc = localizeArticle(rel, lang);
                    const relBrokenKey = `rel_${rel.id}`;
                    return (
                      <div
                        key={rel.id}
                        onClick={() => onSelectArticle(rel)}
                        className="group cursor-pointer rounded-2xl border border-slate-200 hover:border-[#D71920] p-3.5 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
                      >
                        <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-3">
                          {rel.imageUrl && !brokenImages[relBrokenKey] ? (
                            <img
                              src={rel.imageUrl}
                              alt={loc.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [relBrokenKey]: true,
                                }))
                              }
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-[#005F8C] text-slate-200">
                              <BookOpen className="w-6 h-6" />
                            </div>
                          )}
                        </div>

                        <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#D71920] transition-colors leading-snug line-clamp-2">
                          {loc.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                          {loc.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </article>

          {/* Right Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {/* Widget 1: Việc làm mới */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                {lang === 'vi' ? 'Việc làm mới' : 'Latest Jobs'}
              </h2>

              {sidebarJobs.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-500">
                  {lang === 'vi'
                    ? 'Hiện chưa có tin tuyển dụng mới.'
                    : 'No open positions at the moment.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {sidebarJobs.map((job) => {
                    const lj = localizeJob(job, lang);
                    return (
                      <div
                        key={job.id}
                        onClick={() => onSelectJob(job)}
                        className="rounded-xl border border-slate-200 hover:border-[#007DB7] hover:shadow-md p-3.5 transition-all duration-200 cursor-pointer group bg-white space-y-1.5"
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#007DB7] transition-colors leading-snug">
                          {lj.title}{' '}
                          <span className="text-xs font-normal text-slate-500">
                            ({lang === 'vi' ? 'Mới' : 'New'})
                          </span>
                        </div>

                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex items-center gap-2">
                            <Banknote className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>
                              <strong className="font-semibold text-slate-800">
                                {lang === 'vi' ? 'Lương:' : 'Salary:'}
                              </strong>{' '}
                              {lj.salary}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>
                              <strong className="font-semibold text-slate-800">
                                {lang === 'vi' ? 'Vị trí:' : 'Location:'}
                              </strong>{' '}
                              {lj.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">
                              <strong className="font-semibold text-slate-800">
                                {lang === 'vi' ? 'Ngành:' : 'Industry:'}
                              </strong>{' '}
                              {lj.industry}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={onViewAllJobs}
                  className="text-sm font-bold text-[#D71920] hover:underline cursor-pointer"
                >
                  {lang === 'vi' ? 'Xem thêm' : 'View more'}
                </button>
              </div>
            </div>

            {/* Widget 2: ĐƯỢC XEM NHIỀU NHẤT */}
            {mostViewedArticles.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-base sm:text-lg font-extrabold uppercase tracking-wide text-slate-900">
                  {lang === 'vi' ? 'ĐƯỢC XEM NHIỀU NHẤT' : 'MOST VIEWED'}
                </h2>

                <div className="space-y-3">
                  {mostViewedArticles.map((mv) => {
                    const loc = localizeArticle(mv, lang);
                    const mvBrokenKey = `mv_${mv.id}`;
                    return (
                      <div
                        key={mv.id}
                        onClick={() => onSelectArticle(mv)}
                        className="rounded-xl border border-slate-200 hover:border-[#D71920] hover:shadow-md p-2.5 flex items-center gap-3 bg-white transition-all duration-200 cursor-pointer group"
                      >
                        <div className="w-24 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          {mv.imageUrl && !brokenImages[mvBrokenKey] ? (
                            <img
                              src={mv.imageUrl}
                              alt={loc.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [mvBrokenKey]: true,
                                }))
                              }
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-[#005F8C] text-slate-200">
                              <BookOpen className="w-5 h-5" />
                            </div>
                          )}
                        </div>

                        <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#D71920] transition-colors leading-snug line-clamp-3">
                          {loc.title}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
