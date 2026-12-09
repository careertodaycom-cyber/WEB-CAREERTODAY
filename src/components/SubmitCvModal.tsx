import { CheckCircle2, FileText, X } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { INDUSTRIES, INDUSTRY_LABELS } from '../data/translations';
import type { JobItem, Language } from '../types';

interface SubmitCvModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  targetJob?: JobItem | null;
  onSubmitCv: (payload: {
    fullName: string;
    phone: string;
    email: string;
    industry: string;
    jobId: string;
    jobTitle: string;
    portfolioUrl: string;
    note: string;
    cvFileName: string;
  }) => Promise<void>;
}

export function SubmitCvModal({
  isOpen,
  onClose,
  lang,
  targetJob,
  onSubmitCv,
}: SubmitCvModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [industry, setIndustry] = useState<string>(INDUSTRIES[1]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setError('');
      if (targetJob) {
        setIndustry(targetJob.industry);
      }
    }
  }, [isOpen, targetJob]);

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFileName(file.name.slice(0, 200));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError(lang === 'vi' ? 'Vui lòng nhập họ tên đầy đủ.' : 'Please enter your full name.');
      return;
    }

    if (!/^[0-9+\-\s().]{6,30}$/.test(cleanPhone)) {
      setError(
        lang === 'vi' ? 'Số điện thoại không hợp lệ.' : 'Please enter a valid phone number.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(
        lang === 'vi' ? 'Email không đúng định dạng.' : 'Please enter a valid email address.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitCv({
        fullName: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        industry,
        jobId: targetJob?.id ?? '',
        jobTitle: targetJob ? (lang === 'en' && targetJob.titleEn ? targetJob.titleEn : targetJob.title) : '',
        portfolioUrl: portfolioUrl.trim(),
        note: note.trim(),
        cvFileName,
      });
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setPortfolioUrl('');
      setNote('');
      setCvFileName('');
    } catch {
      setError(
        lang === 'vi'
          ? 'Không thể gửi hồ sơ lúc này. Vui lòng thử lại.'
          : 'Unable to submit CV right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'vi' ? 'Gửi hồ sơ ứng viên' : 'Submit CV'}
    >
      <div
        className="bg-white w-full max-w-lg rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {targetJob
                ? lang === 'vi'
                  ? 'Ứng tuyển vị trí'
                  : 'Apply for Position'
                : lang === 'vi'
                  ? 'Gửi hồ sơ ứng viên (CV)'
                  : 'Submit Your CV'}
            </h2>
            {targetJob && (
              <p className="text-xs font-semibold text-[#007DB7] mt-0.5">
                {lang === 'en' && targetJob.titleEn ? targetJob.titleEn : targetJob.title}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {lang === 'vi' ? 'Đã tiếp nhận hồ sơ của bạn' : 'Application Received'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'vi'
                    ? 'Đội ngũ tư vấn CareerToday sẽ xem xét hồ sơ và liên hệ khi có vị trí phù hợp nhất với kinh nghiệm của bạn.'
                    : 'Our CareerToday consultants will review your profile and reach out regarding matching opportunities.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#007DB7] hover:bg-[#005F8C] rounded-lg cursor-pointer"
              >
                {lang === 'vi' ? 'Đóng cửa sổ' : 'Close'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
                >
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'vi' ? 'Số điện thoại *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={180}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'vi' ? 'Lĩnh vực chuyên môn *' : 'Core Industry *'}
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                >
                  {INDUSTRIES.map((k) => (
                    <option key={k} value={k}>
                      {INDUSTRY_LABELS[k][lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'vi'
                    ? 'Liên kết LinkedIn / Portfolio / CV trực tuyến'
                    : 'LinkedIn / Portfolio / Online CV Link'}
                </label>
                <input
                  type="url"
                  maxLength={400}
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'vi' ? 'Đính kèm tệp CV (PDF/DOCX)' : 'Attach CV File Reference (PDF/DOCX)'}
                </label>
                <label className="flex items-center gap-2.5 h-11 px-3.5 border border-dashed border-slate-300 rounded-lg text-xs text-slate-600 hover:border-[#007DB7] cursor-pointer">
                  <FileText className="w-4 h-4 text-[#007DB7] shrink-0" />
                  <span className="truncate">
                    {cvFileName ||
                      (lang === 'vi' ? 'Chọn tệp CV từ thiết bị...' : 'Choose CV file from device...')}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'vi' ? 'Giới thiệu ngắn / Mức lương kỳ vọng' : 'Brief Summary / Expected Package'}
                </label>
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {lang === 'vi' ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg cursor-pointer disabled:opacity-50"
                >
                  {submitting
                    ? lang === 'vi'
                      ? 'Đang gửi...'
                      : 'Submitting...'
                    : lang === 'vi'
                      ? 'Gửi hồ sơ'
                      : 'Submit CV'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
