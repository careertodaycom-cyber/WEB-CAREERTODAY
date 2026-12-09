import { ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';
import { SERVICES, UI_COPY } from '../data/translations';
import type { Language, ServiceType } from '../types';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: ServiceType) => void;
  showAllDetails?: boolean;
  onViewServicesPage?: () => void;
}

export function ServicesSection({
  lang,
  onSelectService,
  showAllDetails = false,
  onViewServicesPage,
}: ServicesSectionProps) {
  const copy = UI_COPY[lang];
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  return (
    <section id="services" className="bg-slate-50 border-b border-slate-200 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              {copy.srv_title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.srv_sub}
            </p>
          </div>

          {!showAllDetails && (
            <button
              type="button"
              onClick={() => {
                if (onViewServicesPage) {
                  onViewServicesPage();
                } else {
                  setDetailModalOpen(true);
                }
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007DB7] hover:text-[#005F8C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.srv_detail_link}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 3-Column Vertical Service Cards with Hover Elevation & Image Zoom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {SERVICES.map((srv) => (
            <article
              key={srv.id}
              className="group bg-white border border-slate-200 hover:border-[#007DB7]/60 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-out"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                  {!brokenImages[srv.id] ? (
                    <img
                      src={srv.image}
                      alt={lang === 'vi' ? srv.titleVi : srv.titleEn}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [srv.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-300">
                      <Briefcase className="w-9 h-9" />
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="text-xs font-bold text-[#007DB7] tabular-nums">
                    {srv.index}.
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#007DB7] transition-colors leading-snug">
                    {lang === 'vi' ? srv.titleVi : srv.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi' ? srv.descVi : srv.descEn}
                  </p>
                  {showAllDetails && (
                    <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-slate-700">
                      {(lang === 'vi' ? srv.detailsVi : srv.detailsEn).map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#007DB7] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectService(srv.id)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg shadow-xs transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{copy.srv_cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Services Modal */}
      {detailModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white w-full max-w-3xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-900">{copy.srv_title}</h3>
              <button
                type="button"
                onClick={() => setDetailModalOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {srv.index}. {lang === 'vi' ? srv.titleVi : srv.titleEn}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setDetailModalOpen(false);
                        onSelectService(srv.id);
                      }}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg cursor-pointer"
                    >
                      {copy.srv_cta}
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi' ? srv.descVi : srv.descEn}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-slate-700">
                    {(lang === 'vi' ? srv.detailsVi : srv.detailsEn).map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#007DB7] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
