import {
  ArrowRight,
  Banknote,
  Briefcase,
  Clock,
  Edit3,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Send,
  Trash2,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  INDUSTRIES,
  INDUSTRY_LABELS,
  LOCATIONS,
  LOCATION_LABELS,
  UI_COPY,
  localizeJob,
} from '../data/translations';
import type { IndustryKey, JobItem, Language, LocationKey } from '../types';

interface JobsSectionProps {
  lang: Language;
  jobs: JobItem[];
  loading: boolean;
  sortBy: 'relevant' | 'newest';
  onSortChange: (sort: 'relevant' | 'newest') => void;
  keyword: string;
  industryFilter: IndustryKey | 'all';
  locationFilter: LocationKey | 'all';
  onKeywordChange?: (kw: string) => void;
  onIndustryChange?: (ind: IndustryKey | 'all') => void;
  onLocationChange?: (loc: LocationKey | 'all') => void;
  showInlineSearch?: boolean;
  onViewAllJobs?: () => void;
  onResetFilters: () => void;
  onSelectJob: (job: JobItem) => void;
  onOpenSubmitCv: () => void;
  isAdmin: boolean;
  onOpenNewJob: () => void;
  onEditJob: (job: JobItem) => void;
  onDeleteJob: (job: JobItem) => void;
}

export function JobsSection({
  lang,
  jobs,
  loading,
  sortBy,
  onSortChange,
  keyword,
  industryFilter,
  locationFilter,
  onKeywordChange,
  onIndustryChange,
  onLocationChange,
  showInlineSearch = false,
  onViewAllJobs,
  onResetFilters,
  onSelectJob,
  onOpenSubmitCv,
  isAdmin,
  onOpenNewJob,
  onEditJob,
  onDeleteJob,
}: JobsSectionProps) {
  const copy = UI_COPY[lang];
  const [imgError, setImgError] = useState(false);

  const filteredJobs = jobs
    .filter((job) => {
      if (industryFilter !== 'all' && job.industry !== industryFilter) return false;
      if (locationFilter !== 'all' && job.location !== locationFilter) return false;

      const q = keyword.trim().toLowerCase();
      if (q) {
        const localized = localizeJob(job, lang);
        const haystack = [
          job.title,
          job.titleEn ?? '',
          job.desc,
          job.descEn ?? '',
          localized.industry,
          localized.location,
          localized.level,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'relevant') {
        if (a.isHot !== b.isHot) return a.isHot ? -1 : 1;
      }
      return 0;
    });

  const hasActiveFilters =
    keyword.trim() !== '' || industryFilter !== 'all' || locationFilter !== 'all';

  return (
    <section id="jobs" className="bg-white border-b border-slate-200 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#D71920]">
              {copy.jobs_eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {copy.jobs_title}
            </h2>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={onOpenNewJob}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{copy.btn_post_job}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="space-y-1">
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
              {copy.jobs_list_label} ({filteredJobs.length})
            </h3>
            {hasActiveFilters && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>
                  {lang === 'vi' ? 'Đang lọc theo tiêu chí tìm kiếm' : 'Filtered results'}
                </span>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 font-semibold text-[#007DB7] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'vi' ? 'Xóa bộ lọc' : 'Reset filters'}</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-500">
              {lang === 'vi' ? 'Sắp xếp' : 'Sort'}
            </span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => onSortChange('relevant')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sortBy === 'relevant'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {copy.sort_relevant}
              </button>
              <button
                type="button"
                onClick={() => onSortChange('newest')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sortBy === 'newest'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {copy.sort_newest}
              </button>
            </div>
          </div>
        </div>

        {showInlineSearch && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 mb-8 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => onKeywordChange?.(e.target.value)}
                placeholder={copy.quick_search_placeholder}
                aria-label={copy.quick_search_placeholder}
                className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#007DB7]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={locationFilter}
                onChange={(e) => onLocationChange?.(e.target.value as LocationKey | 'all')}
                aria-label={lang === 'vi' ? 'Địa điểm' : 'Location'}
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#007DB7]"
              >
                <option value="all">{lang === 'vi' ? 'Tất cả địa điểm' : 'All Locations'}</option>
                {LOCATIONS.map((key) => (
                  <option key={key} value={key}>
                    {LOCATION_LABELS[key][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <select
                value={industryFilter}
                onChange={(e) => onIndustryChange?.(e.target.value as IndustryKey | 'all')}
                aria-label={lang === 'vi' ? 'Ngành nghề' : 'Industry'}
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#007DB7]"
              >
                <option value="all">{lang === 'vi' ? 'Tất cả ngành nghề' : 'All Industries'}</option>
                {INDUSTRIES.map((key) => (
                  <option key={key} value={key}>
                    {INDUSTRY_LABELS[key][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-48 rounded-xl border border-slate-200 bg-slate-50 p-6 animate-pulse"
              />
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl bg-slate-50 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[240px] bg-slate-900">
              {!imgError ? (
                <img
                  src="/src/assets/images/jobs_executive_interview_1796637320682.jpg"
                  alt="CareerToday Talent Advisory"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-300">
                  <Users className="w-10 h-10" />
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'vi'
                    ? 'Kết nối trực tiếp cùng chuyên viên săn đầu người'
                    : 'Connect Directly with CareerToday Advisors'}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {copy.jobs_empty}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenSubmitCv}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.nav_submit_cv}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetFilters();
                    onViewAllJobs?.();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#007DB7] rounded-lg transition-colors cursor-pointer tabular-nums"
                >
                  <span>
                    {copy.jobs_view_all_prefix} {jobs.length} {copy.jobs_view_all_suffix}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="space-y-4">
              {filteredJobs.map((job) => {
                const item = localizeJob(job, lang);
                return (
                  <article
                    key={job.id}
                    onClick={() => onSelectJob(job)}
                    className="bg-white border border-slate-200 hover:border-[#007DB7] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="space-y-2.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#007DB7] transition-colors leading-snug">
                          {item.title}
                        </h3>
                        {job.isHot && (
                          <span className="px-2 py-0.5 text-[11px] font-bold text-[#D71920] bg-red-50 border border-red-200 rounded-md">
                            {lang === 'vi' ? 'Tuyển gấp' : 'Urgent'}
                          </span>
                        )}
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                        <li className="flex items-center gap-2">
                          <Banknote className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>
                            {lang === 'vi' ? 'Mức lương:' : 'Salary:'}{' '}
                            <strong className="font-semibold text-slate-800 tabular-nums">
                              {item.salary}
                            </strong>
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>
                            {lang === 'vi' ? 'Địa điểm:' : 'Location:'} {item.location}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>
                            {lang === 'vi' ? 'Ngành nghề:' : 'Industry:'} {item.industry}, {item.level}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>
                            {lang === 'vi' ? 'Cập nhật:' : 'Updated:'} {item.posted}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                      {isAdmin && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEditJob(job);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#007DB7] bg-white border border-[#007DB7]/30 hover:bg-blue-50 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{lang === 'vi' ? 'Sửa' : 'Edit'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteJob(job);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#D71920] bg-white border border-[#D71920]/30 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{lang === 'vi' ? 'Xóa' : 'Delete'}</span>
                          </button>
                        </div>
                      )}

                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#D71920] mt-auto">
                        <span>{lang === 'vi' ? 'Xem chi tiết' : 'View details'}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenSubmitCv}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{copy.nav_submit_cv}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetFilters();
                  onViewAllJobs?.();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#007DB7] rounded-lg transition-colors cursor-pointer tabular-nums"
              >
                <span>
                  {copy.jobs_view_all_prefix} {jobs.length} {copy.jobs_view_all_suffix}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
