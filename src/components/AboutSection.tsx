import { ArrowRight, Building2, HeartHandshake, Lightbulb, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/translations';
import type { Language } from '../types';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = UI_COPY[lang];
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const numbers = [
    { value: copy.num_1_val, label: copy.num_1_lbl },
    { value: copy.num_2_val, label: copy.num_2_lbl },
    { value: copy.num_3_val, label: copy.num_3_lbl },
    { value: copy.num_4_val, label: copy.num_4_lbl },
  ];

  return (
    <section id="about" className="bg-white border-b border-slate-200">
      {/* Who We Are */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative shadow-sm">
              {!brokenImages.office ? (
                <img
                  src="/src/assets/images/about_careertoday_office_1796636106023.jpg"
                  alt="CareerToday Office at Vincom Center Ho Chi Minh City"
                  referrerPolicy="no-referrer"
                  onError={() => setBrokenImages((p) => ({ ...p, office: true }))}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white bg-slate-800">
                  <Building2 className="w-10 h-10 mb-3 text-slate-300" />
                  <p className="font-display font-bold">CareerToday Group</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 text-xs text-white/95">
                <span className="font-semibold">CAREERTODAY COMPANY LIMITED</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="tabular-nums">MST 0317786199</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              {copy.who_title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{copy.who_p1}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{copy.who_p2}</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{copy.who_p3}</p>

            <div className="pt-2">
              <a
                href="#vision-mission"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('vision-mission')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#007DB7] hover:text-[#005F8C] transition-colors"
              >
                <span>{copy.who_vision_link}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* CareerToday in Numbers */}
      <div className="bg-[#FDF2F2] py-16 lg:py-20 border-y border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            {copy.numbers_title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {numbers.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 text-center shadow-sm border border-rose-100/80 space-y-2"
              >
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#B31218] tabular-nums">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-800">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vision (Left Image, Right Text) */}
      <div id="vision-mission" className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-900">
              {!brokenImages.vision ? (
                <img
                  src="/src/assets/images/vision_global_talent_1796637319780.jpg"
                  alt={copy.vision_label}
                  referrerPolicy="no-referrer"
                  onError={() => setBrokenImages((p) => ({ ...p, vision: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 to-[#005F8C]" />
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {copy.vision_label}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-bold">{copy.vision_brand_lead}</strong>{' '}
              {copy.vision_text}
            </p>
          </div>
        </div>
      </div>

      {/* Mission (Blush Tint Band — Left Text, Right Image) */}
      <div className="bg-[#FDF2F2]/75 py-16 lg:py-20 border-y border-rose-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {copy.mission_label}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.mission_text}
            </p>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-rose-100 bg-slate-900">
              {!brokenImages.mission ? (
                <img
                  src="/src/assets/images/mission_team_synergy_1796637320702.jpg"
                  alt={copy.mission_label}
                  referrerPolicy="no-referrer"
                  onError={() => setBrokenImages((p) => ({ ...p, mission: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-[#D71920]/80" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Core Values (3-Column White Cards matching Attachment 2) */}
      <div className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wider text-[#007DB7] tabular-nums">
                01 · {copy.cv_tag}
              </span>
              <HeartHandshake className="w-5 h-5 text-[#007DB7] shrink-0" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              {copy.cv_1_title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{copy.cv_1}</p>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wider text-[#D71920] tabular-nums">
                02 · {copy.cv_tag}
              </span>
              <ShieldCheck className="w-5 h-5 text-[#D71920] shrink-0" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              {copy.cv_2_title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{copy.cv_2}</p>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wider text-[#007DB7] tabular-nums">
                03 · {copy.cv_tag}
              </span>
              <Lightbulb className="w-5 h-5 text-[#007DB7] shrink-0" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              {copy.cv_3_title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{copy.cv_3}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
