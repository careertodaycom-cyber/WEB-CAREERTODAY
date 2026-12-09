import { Building2, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  INDUSTRIES,
  INDUSTRY_LABELS,
  LOCATIONS,
  LOCATION_LABELS,
  UI_COPY,
} from '../data/translations';
import type { IndustryKey, Language, LocationKey } from '../types';

interface HeroSectionProps {
  lang: Language;
  onQuickFilterJobs: (
    keyword: string,
    industry: IndustryKey | 'all',
    location: LocationKey | 'all'
  ) => void;
  onExploreJobs: () => void;
  onRequestJobOrder: () => void;
}

export function HeroSection({
  lang,
  onQuickFilterJobs,
  onExploreJobs,
  onRequestJobOrder,
}: HeroSectionProps) {
  const copy = UI_COPY[lang];
  const [keyword, setKeyword] = useState('');
  const [industry, setIndustry] = useState<IndustryKey | 'all'>('all');
  const [location, setLocation] = useState<LocationKey | 'all'>('all');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onQuickFilterJobs(keyword, industry, location);
  };

  return (
    <section id="home" className="bg-white pb-10">
      {/* Full-bleed Hero Banner matching CareerToday layout */}
      <div className="relative bg-[#0E294B] overflow-hidden">
        {!imgError && (
          <img
            src="/src/assets/images/hero_executive_bright_1796694486240.jpg"
            alt="CareerToday Executive Search"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-[72%_center] lg:object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#091D36]/88 via-[#0C2C4E]/62 to-[#0D3B66]/20 lg:from-[#0A1F38]/80 lg:via-[#0D2E52]/48 lg:via-45% lg:to-[#0D3B66]/5" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
          <div className="max-w-xl lg:max-w-[540px] space-y-6">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F87171]">
              {copy.hero_badge}
            </p>

            <h1 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.15] tracking-tight text-white text-balance">
              {copy.hero_title}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
              {copy.hero_sub}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#jobs"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreJobs();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{copy.hero_cta_jobs}</span>
              </a>

              <button
                type="button"
                onClick={onRequestJobOrder}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[#007DB7]" />
                <span>{copy.hero_cta_order}</span>
              </button>
            </div>

            <div className="pt-6 mt-4 border-t border-white/15 flex flex-wrap items-center gap-10 sm:gap-14">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {copy.stat_1_val}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">{copy.stat_1_lbl}</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {copy.stat_2_val}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">{copy.stat_2_lbl}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating Quick Job Search Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
              {copy.quick_search_title}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#007DB7]">
              {copy.quick_search_sub}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch"
          >
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={copy.quick_search_placeholder}
                aria-label={copy.quick_search_placeholder}
                className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#007DB7]"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value as LocationKey | 'all')}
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

            <div className="md:col-span-3">
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as IndustryKey | 'all')}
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

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-11 px-4 bg-[#D71920] hover:bg-[#B31218] text-white text-sm font-bold rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{copy.quick_search_btn}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
