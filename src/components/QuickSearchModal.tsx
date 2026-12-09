import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { localizeArticle, localizeJob } from '../data/translations';
import type { ArticleItem, JobItem, Language } from '../types';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: JobItem[];
  articles: ArticleItem[];
  lang: Language;
  onSelectJob: (job: JobItem) => void;
  onSelectArticle: (article: ArticleItem) => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  jobs,
  articles,
  lang,
  onSelectJob,
  onSelectArticle,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedJobs = q
    ? jobs.filter((job) => {
        const l = localizeJob(job, lang);
        return (
          job.title.toLowerCase().includes(q) ||
          (job.titleEn ?? '').toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.industry.toLowerCase().includes(q)
        );
      })
    : [];

  const matchedArticles = q
    ? articles.filter((art) => {
        const l = localizeArticle(art, lang);
        return (
          art.title.toLowerCase().includes(q) ||
          (art.titleEn ?? '').toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q)
        );
      })
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'vi' ? 'Tìm kiếm nhanh' : 'Quick Search'}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#007DB7] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'vi'
                ? 'Tìm kiếm việc làm, ngành nghề, bài viết nhân sự...'
                : 'Search jobs, industries, or HR insights...'
            }
            className="w-full text-sm sm:text-base focus:outline-none text-slate-900 placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto space-y-2 text-sm">
          {!q && (
            <p className="text-xs text-slate-500 text-center py-8">
              {lang === 'vi'
                ? 'Nhập từ khóa để tìm nhanh trong danh sách Việc làm và Blog.'
                : 'Type a keyword to search across Jobs and Blog.'}
            </p>
          )}

          {q && matchedJobs.length === 0 && matchedArticles.length === 0 && (
            <p className="text-xs text-slate-500 text-center py-8">
              {lang === 'vi'
                ? `Không tìm thấy kết quả phù hợp cho "${query}".`
                : `No matching results for "${query}".`}
            </p>
          )}

          {matchedJobs.map((job) => {
            const item = localizeJob(job, lang);
            return (
              <button
                key={job.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectJob(job);
                }}
                className="w-full text-left p-3.5 rounded-lg border border-slate-200 hover:border-[#007DB7] hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div>
                  <div className="text-xs font-semibold text-[#D71920]">
                    {lang === 'vi' ? 'Việc làm' : 'Job'} · {item.industry}
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">{item.title}</div>
                  <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                    {item.location} · {item.salary}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}

          {matchedArticles.map((art) => {
            const item = localizeArticle(art, lang);
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectArticle(art);
                }}
                className="w-full text-left p-3.5 rounded-lg border border-slate-200 hover:border-[#007DB7] hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div>
                  <div className="text-xs font-semibold text-[#007DB7]">
                    Blog · {item.category}
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">{item.title}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
