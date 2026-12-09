import { ImagePlus, Lock, Plus, ShieldCheck, Trash2, Upload, UserPlus, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ARTICLE_CATEGORIES,
  CATEGORY_LABELS,
  INDUSTRIES,
  INDUSTRY_LABELS,
  LEVELS,
  LEVEL_LABELS,
  LOCATIONS,
  LOCATION_LABELS,
} from '../data/translations';
import type {
  AdminEntry,
  ArticleCategory,
  ArticleItem,
  CvSubmissionEntry,
  IndustryKey,
  JobItem,
  JobOrderEntry,
  Language,
  LevelKey,
  LocationKey,
} from '../types';
import { ImageUploadError, processImageUpload } from '../utils/imageUpload';
import { RichTextEditor } from './RichTextEditor';

function stripHtmlTags(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

interface JobEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialJob: JobItem | null;
  onSave: (
    data: Omit<JobItem, 'id' | 'authorUid' | 'isSample'>,
    existingId?: string
  ) => Promise<void>;
}

export function JobEditorModal({
  isOpen,
  onClose,
  lang,
  initialJob,
  onSave,
}: JobEditorModalProps) {
  const [editorLang, setEditorLang] = useState<'vi' | 'en'>('vi');
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [industry, setIndustry] = useState<IndustryKey>('IT/Tech');
  const [level, setLevel] = useState<LevelKey>('Senior/Manager');
  const [location, setLocation] = useState<LocationKey>('TP.HCM');
  const [salary, setSalary] = useState('');
  const [salaryEn, setSalaryEn] = useState('');
  const [posted, setPosted] = useState('Vừa đăng');
  const [postedEn, setPostedEn] = useState('Just posted');
  const [desc, setDesc] = useState('');
  const [descEn, setDescEn] = useState('');
  const [isHot, setIsHot] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setEditorLang('vi');
    if (initialJob) {
      setTitle(initialJob.title);
      setTitleEn(initialJob.titleEn ?? '');
      setIndustry(initialJob.industry);
      setLevel(initialJob.level);
      setLocation(initialJob.location);
      setSalary(initialJob.salary);
      setSalaryEn(initialJob.salaryEn ?? '');
      setPosted(initialJob.posted);
      setPostedEn(initialJob.postedEn ?? '');
      setDesc(initialJob.desc);
      setDescEn(initialJob.descEn ?? '');
      setIsHot(initialJob.isHot);
    } else {
      setTitle('');
      setTitleEn('');
      setIndustry('IT/Tech');
      setLevel('Senior/Manager');
      setLocation('TP.HCM');
      setSalary('');
      setSalaryEn('');
      setPosted('Vừa đăng');
      setPostedEn('Just posted');
      setDesc('');
      setDescEn('');
      setIsHot(true);
    }
  }, [isOpen, initialJob]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const plainDesc = stripHtmlTags(desc);
    if (title.trim().length < 2 || salary.trim().length < 1 || plainDesc.length < 5) {
      setError(
        lang === 'vi'
          ? 'Vui lòng nhập đầy đủ Chức danh, Mức lương và Mô tả công việc (≥ 5 ký tự).'
          : 'Please complete Title, Salary, and Description (≥ 5 chars).'
      );
      return;
    }
    setSaving(true);
    try {
      await onSave(
        {
          title: title.trim().slice(0, 180),
          titleEn: titleEn.trim().slice(0, 180),
          industry,
          level,
          location,
          salary: salary.trim().slice(0, 120),
          salaryEn: salaryEn.trim().slice(0, 120),
          posted: (posted.trim() || 'Vừa đăng').slice(0, 80),
          postedEn: (postedEn.trim() || 'Just posted').slice(0, 80),
          desc: desc.trim().slice(0, 100000),
          descEn: descEn.trim().slice(0, 100000),
          isHot,
        },
        initialJob?.id
      );
      onClose();
    } catch {
      setError(
        lang === 'vi'
          ? 'Không thể lưu tin tuyển dụng. Kiểm tra quyền Admin.'
          : 'Failed to save job posting.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white w-full max-w-3xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            {initialJob
              ? lang === 'vi'
                ? 'Chỉnh sửa Tin Tuyển Dụng'
                : 'Edit Job Posting'
              : lang === 'vi'
                ? 'Đăng Tin Tuyển Dụng Mới'
                : 'Post a New Job'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* Language Edit Switch */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setEditorLang('vi')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                editorLang === 'vi' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
              }`}
            >
              Tiếng Việt *
            </button>
            <button
              type="button"
              onClick={() => setEditorLang('en')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                editorLang === 'en' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
              }`}
            >
              English ({lang === 'vi' ? 'Tùy chọn' : 'Optional'})
            </button>
          </div>

          {editorLang === 'vi' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Chức danh tuyển dụng *
                </label>
                <input
                  type="text"
                  required
                  maxLength={180}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Giám đốc Tài chính / Trưởng phòng Kinh doanh"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Ngành nghề *
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value as IndustryKey)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#007DB7]"
                  >
                    {INDUSTRIES.map((k) => (
                      <option key={k} value={k}>
                        {INDUSTRY_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Cấp bậc *
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as LevelKey)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#007DB7]"
                  >
                    {LEVELS.map((k) => (
                      <option key={k} value={k}>
                        {LEVEL_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Địa điểm làm việc *
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value as LocationKey)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#007DB7]"
                  >
                    {LOCATIONS.map((k) => (
                      <option key={k} value={k}>
                        {LOCATION_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mức lương *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="VD: 2.500 - 3.500 USD"
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mô tả công việc &amp; Yêu cầu chính *
                </label>
                <RichTextEditor
                  value={desc}
                  onChange={setDesc}
                  lang={lang}
                  placeholder="Nhập mô tả vị trí, yêu cầu kinh nghiệm (hỗ trợ Enter xuống dòng, in đậm, in nghiêng, gạch chân, màu chữ, font chữ, danh sách)..."
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Job Title (EN)
                </label>
                <input
                  type="text"
                  maxLength={180}
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="e.g., Chief Financial Officer / Senior Tech Lead"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Salary Range (EN)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={salaryEn}
                  onChange={(e) => setSalaryEn(e.target.value)}
                  placeholder="e.g., $2,500 – $3,500 USD"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Description &amp; Requirements (EN)
                </label>
                <RichTextEditor
                  value={descEn}
                  onChange={setDescEn}
                  lang={lang}
                  placeholder="Enter English role overview and requirements..."
                />
              </div>
            </>
          )}

          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isHot}
              onChange={(e) => setIsHot(e.target.checked)}
              className="w-4 h-4 accent-[#D71920]"
            />
            <span>
              {lang === 'vi'
                ? 'Gắn nhãn Tuyển gấp / Nổi bật'
                : 'Mark as Urgent / Featured Role'}
            </span>
          </label>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 px-6 text-sm font-bold text-white bg-[#007DB7] hover:bg-[#005F8C] rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              {saving
                ? lang === 'vi'
                  ? 'Đang lưu...'
                  : 'Saving...'
                : initialJob
                  ? lang === 'vi'
                    ? 'Lưu thay đổi tin tuyển dụng'
                    : 'Save Job Changes'
                  : lang === 'vi'
                    ? 'Đăng tin lên Cổng việc làm ngay'
                    : 'Publish Job to Portal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ArticleEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialArticle: ArticleItem | null;
  onSave: (
    data: Omit<ArticleItem, 'id' | 'authorUid' | 'isSample'>,
    existingId?: string
  ) => Promise<void>;
}

export function ArticleEditorModal({
  isOpen,
  onClose,
  lang,
  initialArticle,
  onSave,
}: ArticleEditorModalProps) {
  const [editorLang, setEditorLang] = useState<'vi' | 'en'>('vi');
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [category, setCategory] = useState<ArticleCategory>('Thị trường lao động');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [metaKeywords, setMetaKeywords] = useState('');
  const [summary, setSummary] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [content, setContent] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [imageError, setImageError] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const coverInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setImageError('');
    setEditorLang('vi');
    if (initialArticle) {
      setTitle(initialArticle.title);
      setTitleEn(initialArticle.titleEn ?? '');
      setCategory(initialArticle.category);
      setMetaTitle(initialArticle.metaTitle ?? '');
      setMetaDescription(initialArticle.metaDescription ?? '');
      setMetaKeywords(initialArticle.metaKeywords ?? '');
      setSummary(initialArticle.summary);
      setSummaryEn(initialArticle.summaryEn ?? '');
      setContent(initialArticle.content);
      setContentEn(initialArticle.contentEn ?? '');
      setPublishedDate(initialArticle.publishedDate);
      setImageUrl(initialArticle.imageUrl ?? '');
      setImageFileName(
        initialArticle.imageUrl?.startsWith('data:')
          ? lang === 'vi'
            ? 'Ảnh đã tải lên'
            : 'Uploaded image'
          : ''
      );
    } else {
      const today = new Date();
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      setTitle('');
      setTitleEn('');
      setCategory('Thị trường lao động');
      setMetaTitle('');
      setMetaDescription('');
      setMetaKeywords('');
      setSummary('');
      setSummaryEn('');
      setContent('');
      setContentEn('');
      setPublishedDate(`${dd}/${mm}/${today.getFullYear()}`);
      setImageUrl('');
      setImageFileName('');
    }
  }, [isOpen, initialArticle, lang]);

  if (!isOpen) return null;

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return;
    setImageError('');
    setUploadingCover(true);
    try {
      const dataUrl = await processImageUpload(file, {
        maxDim: 1280,
        targetDataUrlChars: 240_000,
      });
      setImageUrl(dataUrl);
      setImageFileName(file.name);
    } catch (err) {
      if (err instanceof ImageUploadError && err.code === 'TOO_LARGE') {
        setImageError(
          lang === 'vi'
            ? 'Tệp vượt quá 600KB. Vui lòng chọn ảnh dung lượng từ 600KB trở xuống.'
            : 'File exceeds 600KB limit. Please upload an image ≤ 600KB.'
        );
      } else {
        setImageError(
          lang === 'vi' ? 'Tệp không phải hình ảnh hợp lệ.' : 'Please choose a valid image file.'
        );
      }
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const plainContent = stripHtmlTags(content);
    const derivedSummary =
      summary.trim() ||
      metaDescription.trim() ||
      plainContent.slice(0, 220) ||
      title.trim();

    if (title.trim().length < 2 || plainContent.length < 10 || derivedSummary.length < 5) {
      setError(
        lang === 'vi'
          ? 'Vui lòng nhập Tiêu đề (≥ 2 ký tự) và Nội dung bài viết (≥ 10 ký tự).'
          : 'Please complete Title (≥ 2 chars) and Content (≥ 10 chars).'
      );
      return;
    }

    setSaving(true);
    try {
      await onSave(
        {
          title: title.trim().slice(0, 200),
          titleEn: titleEn.trim().slice(0, 200),
          category,
          summary: derivedSummary.slice(0, 600),
          summaryEn: (summaryEn.trim() || derivedSummary).slice(0, 600),
          content: content.trim().slice(0, 700000),
          contentEn: contentEn.trim().slice(0, 700000),
          publishedDate: (publishedDate.trim() || '2026').slice(0, 40),
          imageUrl: (imageUrl.trim() || '/src/assets/images/blog_hr_insights_1796636105670.jpg').slice(
            0,
            850000
          ),
          metaTitle: (metaTitle.trim() || title.trim()).slice(0, 200),
          metaDescription: (metaDescription.trim() || derivedSummary).slice(0, 500),
          metaKeywords: (metaKeywords.trim() || 'CareerToday, HR, Tuyển dụng').slice(0, 400),
        },
        initialArticle?.id
      );
      onClose();
    } catch {
      setError(lang === 'vi' ? 'Không thể lưu bài viết.' : 'Failed to save article.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white w-full max-w-3xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            {initialArticle
              ? lang === 'vi'
                ? 'Chỉnh sửa bài viết Blog'
                : 'Edit Blog Post'
              : lang === 'vi'
                ? 'Đăng bài viết Blog mới'
                : 'Publish New Blog Post'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* Language Edit Switch */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setEditorLang('vi')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                editorLang === 'vi' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
              }`}
            >
              Tiếng Việt *
            </button>
            <button
              type="button"
              onClick={() => setEditorLang('en')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                editorLang === 'en' ? 'bg-white text-[#007DB7] shadow-xs' : 'text-slate-600'
              }`}
            >
              English ({lang === 'vi' ? 'Tùy chọn' : 'Optional'})
            </button>
          </div>

          {editorLang === 'vi' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  <span className="text-[#D71920]">*</span> Tiêu đề
                </label>
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Tiêu đề bài viết"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Chuyên mục
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#007DB7]"
                  >
                    {ARTICLE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_LABELS[c][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'vi' ? 'Ngày đăng' : 'Date'}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={40}
                    value={publishedDate}
                    onChange={(e) => setPublishedDate(e.target.value)}
                    className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Meta Title (SEO)
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Meta Title (cho SEO)"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Meta Description (SEO)
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Meta Description"
                  className="w-full p-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
                <div className="text-right text-[11px] text-slate-400 tabular-nums mt-0.5">
                  {metaDescription.length} / 500
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Meta Keywords (SEO)
                </label>
                <input
                  type="text"
                  maxLength={400}
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  placeholder="keyword1, keyword2, keyword3"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  <span className="text-[#D71920]">*</span> Nội dung
                </label>
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                  lang={lang}
                  allowImages
                  minHeightClass="min-h-[220px]"
                  placeholder="Soạn nội dung bài viết Blog (hỗ trợ nhiều font chữ, kiểu đoạn, màu chữ, in đậm, in nghiêng, gạch chân, Enter xuống dòng và chèn ảnh ≤ 600KB)..."
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <label className="block text-xs font-bold text-slate-700">
                  <span className="text-[#D71920]">*</span> Hình ảnh{' '}
                  <span className="font-normal text-slate-500">
                    (Khuyên dùng 100–300KB, tối đa 600KB)
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleCoverUpload(e.target.files?.[0])}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingCover}
                    onClick={() => coverInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#0B172A] hover:bg-slate-800 rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingCover ? 'Đang tải...' : 'Chọn tệp'}</span>
                  </button>
                  <span className="text-xs text-slate-500 truncate max-w-xs">
                    {imageFileName || 'Không có tệp nào được chọn'}
                  </span>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl('');
                        setImageFileName('');
                      }}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Xóa ảnh
                    </button>
                  )}
                </div>

                {imageError && <p className="text-xs text-red-600 font-medium">{imageError}</p>}

                {imageUrl && (
                  <div className="aspect-[16/9] max-w-xs rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img
                      src={imageUrl}
                      alt="Cover preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <ImagePlus className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    maxLength={850000}
                    value={imageUrl.startsWith('data:') ? '' : imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImageFileName('');
                    }}
                    placeholder={
                      lang === 'vi'
                        ? 'Hoặc dán liên kết hình ảnh (URL)...'
                        : 'Or paste image URL...'
                    }
                    className="w-full h-9 px-3 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-[#007DB7]"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Title (EN)
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Article title in English"
                  className="w-full h-11 px-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Summary (EN)
                </label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  placeholder="Short article summary in English"
                  className="w-full p-3.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#007DB7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Article Content (EN)
                </label>
                <RichTextEditor
                  value={contentEn}
                  onChange={setContentEn}
                  lang={lang}
                  allowImages
                  minHeightClass="min-h-[220px]"
                  placeholder="Write English article body..."
                />
              </div>
            </>
          )}

          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-600 cursor-pointer"
            >
              {lang === 'vi' ? 'Hủy' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 text-sm font-bold text-white bg-[#007DB7] hover:bg-[#005F8C] rounded-xl cursor-pointer disabled:opacity-50"
            >
              {saving
                ? lang === 'vi'
                  ? 'Đang lưu...'
                  : 'Saving...'
                : initialArticle
                  ? lang === 'vi'
                    ? 'Cập nhật bài viết'
                    : 'Save Article'
                  : lang === 'vi'
                    ? 'Xuất bản bài viết'
                    : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface AdminSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  signingIn: boolean;
  onSignIn: () => void;
}

export function AdminSignInModal({
  isOpen,
  onClose,
  lang,
  signingIn,
  onSignIn,
}: AdminSignInModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white w-full max-w-md rounded-xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-[#007DB7]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'vi' ? 'Đăng nhập Quản trị viên' : 'Administrator Sign In'}
              </h2>
              <p className="text-xs text-slate-500">CareerToday Group Portal</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          {lang === 'vi'
            ? 'Sử dụng tài khoản Google được cấp quyền quản trị để đăng tin tuyển dụng, xuất bản bài viết Blog và xem hồ sơ ứng viên.'
            : 'Sign in with an authorized Google account to manage job postings, blog insights, and incoming candidate applications.'}
        </p>

        <button
          type="button"
          onClick={onSignIn}
          disabled={signingIn}
          className="w-full py-3 px-4 bg-[#007DB7] hover:bg-[#005F8C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
        >
          {signingIn
            ? lang === 'vi'
              ? 'Đang xác thực...'
              : 'Signing in...'
            : lang === 'vi'
              ? 'Đăng nhập bằng Google'
              : 'Continue with Google'}
        </button>
      </div>
    </div>
  );
}

interface AdminWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialTab?: 'orders' | 'cvs' | 'admins';
  currentUserEmail: string;
  admins: AdminEntry[];
  jobOrders: JobOrderEntry[];
  cvSubmissions: CvSubmissionEntry[];
  onAddAdmin: (email: string, name: string) => Promise<void>;
  onRemoveAdmin: (admin: AdminEntry) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, status: JobOrderEntry['status']) => Promise<void>;
  onUpdateCvStatus: (cvId: string, status: CvSubmissionEntry['status']) => Promise<void>;
  onDeleteOrder: (orderId: string) => Promise<void>;
  onDeleteCv: (cvId: string) => Promise<void>;
}

export function AdminWorkspaceModal({
  isOpen,
  onClose,
  lang,
  initialTab = 'orders',
  currentUserEmail,
  admins,
  jobOrders,
  cvSubmissions,
  onAddAdmin,
  onRemoveAdmin,
  onUpdateOrderStatus,
  onUpdateCvStatus,
  onDeleteOrder,
  onDeleteCv,
}: AdminWorkspaceModalProps) {
  const [tab, setTab] = useState<'orders' | 'cvs' | 'admins'>(initialTab);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [adminError, setAdminError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAdminError('');
    const email = newEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAdminError(lang === 'vi' ? 'Email không hợp lệ.' : 'Invalid email address.');
      return;
    }
    setAdding(true);
    try {
      await onAddAdmin(email, newName.trim());
      setNewEmail('');
      setNewName('');
    } catch {
      setAdminError(lang === 'vi' ? 'Không thể thêm quản trị viên.' : 'Failed to add admin.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white w-full max-w-4xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#007DB7]" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'vi' ? 'Không gian Quản trị CareerToday' : 'CareerToday Admin Workspace'}
              </h2>
              <p className="text-xs text-slate-500">{currentUserEmail}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 border-b border-slate-200 flex items-center gap-2 bg-slate-50">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 cursor-pointer whitespace-nowrap ${
              tab === 'orders'
                ? 'border-[#007DB7] text-[#007DB7] bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'vi' ? `Yêu cầu doanh nghiệp (${jobOrders.length})` : `Job Orders (${jobOrders.length})`}
          </button>
          <button
            type="button"
            onClick={() => setTab('cvs')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 cursor-pointer whitespace-nowrap ${
              tab === 'cvs'
                ? 'border-[#007DB7] text-[#007DB7] bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'vi' ? `Hồ sơ ứng viên (${cvSubmissions.length})` : `CV Submissions (${cvSubmissions.length})`}
          </button>
          <button
            type="button"
            onClick={() => setTab('admins')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 cursor-pointer whitespace-nowrap ${
              tab === 'admins'
                ? 'border-[#007DB7] text-[#007DB7] bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'vi' ? `Phân quyền Admin (${admins.length})` : `Admins (${admins.length})`}
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {tab === 'orders' && (
            <div className="space-y-3">
              {jobOrders.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">
                  {lang === 'vi' ? 'Chưa có yêu cầu tuyển dụng nào.' : 'No job orders yet.'}
                </p>
              ) : (
                jobOrders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-sm text-slate-900">
                        {order.companyName} — {order.positionAndHeadcount}
                      </div>
                      <div className="text-xs text-slate-600 tabular-nums">
                        {order.contactPerson} · {order.phone}
                        {order.email ? ` · ${order.email}` : ''}
                      </div>
                      {order.notes && (
                        <p className="text-xs text-slate-500 pt-1">{order.notes}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.id, e.target.value as JobOrderEntry['status'])
                        }
                        className="h-9 px-2.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                      >
                        <option value="new">{lang === 'vi' ? 'Mới' : 'New'}</option>
                        <option value="contacted">{lang === 'vi' ? 'Đã liên hệ' : 'Contacted'}</option>
                        <option value="closed">{lang === 'vi' ? 'Hoàn tất' : 'Closed'}</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onDeleteOrder(order.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'cvs' && (
            <div className="space-y-3">
              {cvSubmissions.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">
                  {lang === 'vi' ? 'Chưa có hồ sơ ứng viên nào.' : 'No CV submissions yet.'}
                </p>
              ) : (
                cvSubmissions.map((cv) => (
                  <div
                    key={cv.id}
                    className="border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-sm text-slate-900">
                        {cv.fullName}
                        {cv.jobTitle ? ` · ${cv.jobTitle}` : ''}
                      </div>
                      <div className="text-xs text-slate-600 tabular-nums">
                        {cv.industry} · {cv.phone} · {cv.email}
                      </div>
                      {(cv.cvFileName || cv.portfolioUrl) && (
                        <div className="text-xs text-[#007DB7]">
                          {cv.cvFileName ? `File: ${cv.cvFileName}` : ''}{' '}
                          {cv.portfolioUrl ? (
                            <a
                              href={cv.portfolioUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline ml-1"
                            >
                              {cv.portfolioUrl}
                            </a>
                          ) : null}
                        </div>
                      )}
                      {cv.note && <p className="text-xs text-slate-500 pt-1">{cv.note}</p>}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={cv.status}
                        onChange={(e) =>
                          onUpdateCvStatus(cv.id, e.target.value as CvSubmissionEntry['status'])
                        }
                        className="h-9 px-2.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                      >
                        <option value="new">{lang === 'vi' ? 'Mới' : 'New'}</option>
                        <option value="reviewed">{lang === 'vi' ? 'Đã xem' : 'Reviewed'}</option>
                        <option value="archived">{lang === 'vi' ? 'Lưu trữ' : 'Archived'}</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onDeleteCv(cv.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'admins' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddAdmin}
                className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3"
              >
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-[#007DB7]" />
                  <span>{lang === 'vi' ? 'Thêm Quản trị viên mới' : 'Add Authorized Admin'}</span>
                </div>
                {adminError && <p className="text-xs text-red-600">{adminError}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="email@careertoday.com.vn"
                    className="sm:col-span-5 h-10 px-3 bg-white border border-slate-200 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Họ tên (tùy chọn)' : 'Name (optional)'}
                    className="sm:col-span-4 h-10 px-3 bg-white border border-slate-200 rounded-lg text-sm"
                  />
                  <button
                    type="submit"
                    disabled={adding}
                    className="sm:col-span-3 h-10 px-4 bg-[#007DB7] hover:bg-[#005F8C] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'Thêm Admin' : 'Add Admin'}</span>
                  </button>
                </div>
              </form>

              <div className="space-y-2">
                {admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{admin.email}</div>
                      {admin.name && <div className="text-xs text-slate-500">{admin.name}</div>}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveAdmin(admin)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      aria-label="Remove admin"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
