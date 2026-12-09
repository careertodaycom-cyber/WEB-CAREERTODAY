import { Globe, Lock, LogOut, Mail, Phone, ShieldCheck } from 'lucide-react';
import { SERVICES, UI_COPY } from '../data/translations';
import type { Language, PageRoute, ServiceType } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  isAdmin: boolean;
  signingIn: boolean;
  onNavigate: (page: PageRoute) => void;
  onAdminSignInClick: () => void;
  onAdminSignOut: () => void;
  onOpenAdminWorkspace: () => void;
  onSelectService: (srv: ServiceType) => void;
  onOpenSubmitCv: () => void;
  onShowJobs: () => void;
  onShowInterviewTips: () => void;
}

export function Footer({
  lang,
  isAdmin,
  signingIn,
  onNavigate,
  onAdminSignInClick,
  onAdminSignOut,
  onOpenAdminWorkspace,
  onSelectService,
  onOpenSubmitCv,
  onShowJobs,
  onShowInterviewTips,
}: FooterProps) {
  const copy = UI_COPY[lang];

  return (
    <footer className="bg-[#183354] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top 4-Column Corporate Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Column 1: Brand Contact & Social Channels */}
          <div className="lg:col-span-3 space-y-4">
            <BrandLogo variant="footer" />

            <div className="text-xs sm:text-sm space-y-2.5 pt-1">
              <p className="flex items-center gap-2.5 text-slate-200 tabular-nums">
                <Phone className="w-4 h-4 text-slate-300 shrink-0" />
                <a href="tel:+84877699759" className="hover:text-white transition-colors">
                  +84 877 699 759
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-slate-200">
                <Mail className="w-4 h-4 text-slate-300 shrink-0" />
                <a
                  href="mailto:hr@careertoday.com.vn"
                  className="hover:text-white transition-colors"
                >
                  hr@careertoday.com.vn
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-slate-200">
                <Globe className="w-4 h-4 text-slate-300 shrink-0" />
                <a
                  href="https://careertoday.com.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  careertoday.com.vn
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.linkedin.com/company/career-today/home/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-7 h-7 rounded bg-white text-[#183354] hover:bg-[#007DB7] hover:text-white flex items-center justify-center text-xs font-extrabold transition-colors"
              >
                in
              </a>
              <a
                href="https://www.facebook.com/CareerTodayVn?locale=vi_VN"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded bg-white text-[#183354] hover:bg-[#1877F2] hover:text-white flex items-center justify-center text-xs font-extrabold transition-colors"
              >
                f
              </a>
              <a
                href="https://www.tiktok.com/@careertodayy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-7 h-7 rounded bg-white text-[#183354] hover:bg-[#D71920] hover:text-white flex items-center justify-center text-[11px] font-extrabold transition-colors"
              >
                TT
              </a>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              {lang === 'vi'
                ? 'Giải pháp tuyển dụng & nhân sự chuyên sâu bởi CareerToday Group'
                : 'Executive Search & Talent Solutions by CareerToday Group'}
            </p>
          </div>

          {/* Column 2: Về Chúng Tôi */}
          <div className="lg:col-span-3 text-xs sm:text-[13px] space-y-3">
            <div className="text-white font-bold uppercase tracking-wider text-sm">
              {lang === 'vi' ? 'VỀ CHÚNG TÔI' : 'ABOUT US'}
            </div>
            <ul className="space-y-2.5 text-slate-200">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {lang === 'vi' ? 'Chúng tôi là ai' : 'Who we are'}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {lang === 'vi' ? 'Sứ mệnh & Tầm nhìn' : 'Mission & Vision'}
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog');
                  }}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {copy.nav_news}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {copy.nav_contact}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {lang === 'vi' ? 'Dịch vụ nhân sự' : 'HR Services'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Dành Cho Nhà Tuyển Dụng */}
          <div className="lg:col-span-3 text-xs sm:text-[13px] space-y-3">
            <div className="text-white font-bold uppercase tracking-wider text-sm">
              {lang === 'vi' ? 'DÀNH CHO NHÀ TUYỂN DỤNG' : 'FOR EMPLOYERS'}
            </div>
            <ul className="space-y-2.5 text-slate-200">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(s.id)}
                    className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    {lang === 'vi' ? s.titleVi : s.titleEn}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {copy.hero_cta_order}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Dành Cho Người Tìm Việc */}
          <div className="lg:col-span-3 text-xs sm:text-[13px] space-y-3">
            <div className="text-white font-bold uppercase tracking-wider text-sm">
              {lang === 'vi' ? 'DÀNH CHO NGƯỜI TÌM VIỆC' : 'FOR JOB SEEKERS'}
            </div>
            <ul className="space-y-2.5 text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={onOpenSubmitCv}
                  className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'Gửi CV của bạn' : 'Submit Your CV'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onShowJobs}
                  className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {copy.nav_jobs}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onShowJobs}
                  className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'Tuyển dụng nổi bật' : 'Featured Openings'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onShowInterviewTips}
                  className="text-left hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'Bí quyết phỏng vấn & Blog' : 'Interview Tips & Blog'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Corporate Legal Info & Security Verification */}
        <div className="pt-8 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-1.5">
            <p className="font-semibold text-white">
              {lang === 'vi'
                ? 'Công ty TNHH CareerToday (CareerToday Company Limited)'
                : 'CAREERTODAY COMPANY LIMITED'}
            </p>
            <p>
              {lang === 'vi'
                ? 'Trụ sở chính: L17-11, Tầng 17, Tòa nhà Vincom Center, 72 Lê Thánh Tôn, Phường Sài Gòn, Thành phố Hồ Chí Minh, Việt Nam'
                : 'Head Office: L17-11, Floor 17, Vincom Center, 72 Le Thanh Ton, Saigon Ward, Ho Chi Minh City, Vietnam'}
            </p>
            <p className="tabular-nums">
              {lang === 'vi'
                ? 'Điện thoại: +84 877 699 759 · Email: hr@careertoday.com.vn'
                : 'Hotline: +84 877 699 759 · Email: hr@careertoday.com.vn'}
            </p>
            <p className="tabular-nums">
              {lang === 'vi'
                ? 'Mã số doanh nghiệp / Giấy phép ĐKKD: 0317786199'
                : 'Business Registration No.: 0317786199'}
            </p>
            <p className="pt-1 text-slate-300">
              {lang === 'vi'
                ? 'Bản quyền © 2026 www.careertoday.com.vn. Mọi quyền được bảo lưu.'
                : 'Copyright © 2026 www.careertoday.com.vn. All rights reserved.'}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white text-slate-900 border border-slate-200 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" />
              <div className="leading-tight">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Secured by
                </div>
                <div className="text-xs font-extrabold text-slate-900">SSL Encrypted</div>
              </div>
            </div>

            {isAdmin ? (
              <div className="inline-flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={onOpenAdminWorkspace}
                  className="inline-flex items-center gap-1 text-emerald-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Quản trị viên' : 'Admin Panel'}</span>
                </button>
                <button
                  type="button"
                  onClick={onAdminSignOut}
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Đăng xuất Admin' : 'Admin Sign Out'}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onAdminSignInClick}
                disabled={signingIn}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Quản trị viên' : 'Admin'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
