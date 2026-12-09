import {
  FileText,
  Inbox,
  Lock,
  LogOut,
  Menu,
  Plus,
  Send,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/translations';
import type { Language, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onChangeLang: (lang: Language) => void;
  onOpenSubmitCv: () => void;
  isAdmin: boolean;
  adminEmail: string;
  pendingIntakeCount: number;
  onAdminSignInClick: () => void;
  onAdminSignOut: () => void;
  onOpenNewJob: () => void;
  onOpenNewArticle: () => void;
  onOpenAdminWorkspace: (initialTab?: 'orders' | 'cvs' | 'admins') => void;
}

export function Header({
  lang,
  activePage,
  onNavigate,
  onChangeLang,
  onOpenSubmitCv,
  isAdmin,
  adminEmail,
  pendingIntakeCount,
  onAdminSignInClick,
  onAdminSignOut,
  onOpenNewJob,
  onOpenNewArticle,
  onOpenAdminWorkspace,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navLinks: { page: PageRoute; href: string; label: string }[] = [
    { page: 'home', href: '#home', label: copy.nav_home },
    { page: 'about', href: '#about', label: copy.nav_about },
    { page: 'jobs', href: '#jobs', label: copy.nav_jobs },
    { page: 'services', href: '#services', label: copy.nav_services },
    { page: 'blog', href: '#blog', label: copy.nav_news },
    { page: 'contact', href: '#contact', label: copy.nav_contact },
  ];

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Dark Navy Admin Bar (matches CareerToday Admin Bar) */}
      {isAdmin && (
        <div className="bg-[#0B172A] text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'vi' ? 'Chế độ Quản trị viên' : 'Administrator Mode'}
                {adminEmail ? ` (${adminEmail})` : ''}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenNewJob}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#007DB7] hover:bg-[#005F8C] text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{copy.btn_post_job}</span>
              </button>

              <button
                type="button"
                onClick={onOpenNewArticle}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#D71920] hover:bg-[#B31218] text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{copy.btn_post_news}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAdminWorkspace('admins')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <UserCog className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Quản lý Admin' : 'Manage Admins'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAdminWorkspace('orders')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Inbox className="w-3.5 h-3.5" />
                <span>
                  {lang === 'vi' ? 'Hồ sơ & Yêu cầu' : 'Inbox'}
                  {pendingIntakeCount > 0 ? ` (${pendingIntakeCount})` : ''}
                </span>
              </button>

              <button
                type="button"
                onClick={onAdminSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Đăng xuất' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main White Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007DB7] rounded-md"
            aria-label="CareerToday Group"
          >
            <BrandLogo variant="header" />
          </a>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-700"
          >
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.page);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#D71920] text-[#007DB7] font-bold'
                      : 'border-transparent hover:border-[#007DB7] hover:text-[#007DB7]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSubmitCv}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{copy.nav_submit_cv}</span>
            </button>

            <div
              className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => onChangeLang('vi')}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-white text-[#007DB7] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#007DB7] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            {!isAdmin && (
              <button
                type="button"
                onClick={onAdminSignInClick}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-[#007DB7] hover:text-[#007DB7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activePage === link.page;
                return (
                  <a
                    key={link.page}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.page);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-sky-50 text-[#007DB7] font-bold'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => onChangeLang('vi')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                    lang === 'vi' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  VI
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                    lang === 'en' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  EN
                </button>
              </div>

              {!isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onAdminSignInClick();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSubmitCv();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg cursor-pointer"
            >
              {copy.nav_submit_cv}
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
