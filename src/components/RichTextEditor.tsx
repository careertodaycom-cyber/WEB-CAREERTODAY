import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  CornerDownLeft,
  ImagePlus,
  Italic,
  List,
  ListOrdered,
  Palette,
  Underline,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '../types';
import { ImageUploadError, processImageUpload } from '../utils/imageUpload';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  lang: Language;
  placeholder?: string;
  allowImages?: boolean;
  minHeightClass?: string;
}

const FONT_OPTIONS = [
  { label: 'Mặc định (Sans)', labelEn: 'Default (Sans)', value: 'Plus Jakarta Sans' },
  { label: 'Inter', labelEn: 'Inter', value: 'Inter' },
  { label: 'Georgia (Serif)', labelEn: 'Georgia (Serif)', value: 'Georgia' },
  { label: 'Times New Roman', labelEn: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Merriweather', labelEn: 'Merriweather', value: 'Merriweather' },
  { label: 'Roboto Mono', labelEn: 'Roboto Mono', value: 'Roboto Mono' },
];

const SIZE_OPTIONS = [
  { label: 'Nhỏ', labelEn: 'Small', value: '2' },
  { label: 'Cỡ thường', labelEn: 'Normal', value: '3' },
  { label: 'Lớn', labelEn: 'Large', value: '4' },
  { label: 'Rất lớn', labelEn: 'XL', value: '5' },
];

const COLOR_SWATCHES = [
  '#0F172A',
  '#475569',
  '#007DB7',
  '#D71920',
  '#059669',
  '#7C3AED',
  '#D97706',
];

function formatPlainTextToInitialHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/<\s*(p|div|br|h[1-4]|strong|b|em|i|u|ul|ol|li|blockquote|span|font|img)\b/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed
    .split(/\n/)
    .map((line) => {
      const safe = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<p>${safe || '<br>'}</p>`;
    })
    .join('');
}

export function RichTextEditor({
  value,
  onChange,
  lang,
  placeholder,
  allowImages = false,
  minHeightClass = 'min-h-[180px]',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastEmittedRef = useRef<string>('');
  const [showColors, setShowColors] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#0F172A');
  const [imgStatus, setImgStatus] = useState('');
  const [uploadingImg, setUploadingImg] = useState(false);

  // Sync external initial/reset value into DOM without clobbering active typing
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastEmittedRef.current) {
      const normalized = formatPlainTextToInitialHtml(value);
      el.innerHTML = normalized;
      lastEmittedRef.current = value;
    }
  }, [value]);

  const emitChange = () => {
    const el = editorRef.current;
    if (!el) return;
    const html = el.innerHTML;
    lastEmittedRef.current = html;
    onChange(html);
  };

  const runCmd = (command: string, commandVal?: string) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand('defaultParagraphSeparator', false, 'p');
    document.execCommand(command, false, commandVal);
    emitChange();
  };

  const handleBlockChange = (tag: string) => {
    runCmd('formatBlock', tag);
  };

  const handleFontChange = (fontName: string) => {
    runCmd('fontName', fontName);
  };

  const handleSizeChange = (sizeCode: string) => {
    runCmd('fontSize', sizeCode);
  };

  const handleColorPick = (hex: string) => {
    setSelectedColor(hex);
    setShowColors(false);
    runCmd('foreColor', hex);
  };

  const handleInsertLineBreak = () => {
    runCmd('insertHTML', '<p><br></p>');
  };

  const handleInlineImageSelected = async (file: File | undefined) => {
    if (!file) return;
    setImgStatus('');
    setUploadingImg(true);
    try {
      const dataUrl = await processImageUpload(file, {
        maxDim: 1000,
        targetDataUrlChars: 140_000,
      });
      const el = editorRef.current;
      if (el) {
        el.focus();
        const safeAlt = file.name.replace(/["<>]/g, '').slice(0, 120);
        document.execCommand(
          'insertHTML',
          false,
          `<p><img src="${dataUrl}" alt="${safeAlt}" style="max-width:100%; border-radius:12px;" /></p><p><br></p>`
        );
        emitChange();
      }
      setImgStatus(file.name);
    } catch (err) {
      if (err instanceof ImageUploadError && err.code === 'TOO_LARGE') {
        setImgStatus(
          lang === 'vi'
            ? 'Ảnh vượt quá 600KB. Vui lòng chọn ảnh nhỏ hơn 600KB.'
            : 'Image exceeds 600KB limit.'
        );
      } else {
        setImgStatus(
          lang === 'vi' ? 'Không thể tải ảnh hợp lệ.' : 'Unable to insert selected image.'
        );
      }
    } finally {
      setUploadingImg(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-visible focus-within:border-[#007DB7] transition-colors">
      {/* Toolbar */}
      <div className="bg-slate-50 border-b border-slate-200 px-2.5 py-2 rounded-t-xl flex flex-wrap items-center gap-1.5">
        {/* Paragraph / Heading */}
        <select
          aria-label={lang === 'vi' ? 'Kiểu đoạn' : 'Paragraph style'}
          defaultValue="p"
          onChange={(e) => handleBlockChange(e.target.value)}
          className="h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none focus:border-[#007DB7] cursor-pointer"
        >
          <option value="p">{lang === 'vi' ? 'Đoạn văn' : 'Paragraph'}</option>
          <option value="h2">{lang === 'vi' ? 'Tiêu đề lớn (H2)' : 'Heading H2'}</option>
          <option value="h3">{lang === 'vi' ? 'Tiêu đề nhỏ (H3)' : 'Heading H3'}</option>
          <option value="blockquote">{lang === 'vi' ? 'Trích dẫn' : 'Quote'}</option>
        </select>

        {/* Font Family */}
        <select
          aria-label={lang === 'vi' ? 'Font chữ' : 'Font family'}
          defaultValue="Plus Jakarta Sans"
          onChange={(e) => handleFontChange(e.target.value)}
          className="h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none focus:border-[#007DB7] cursor-pointer max-w-[130px]"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {lang === 'vi' ? f.label : f.labelEn}
            </option>
          ))}
        </select>

        {/* Font Size */}
        <select
          aria-label={lang === 'vi' ? 'Cỡ chữ' : 'Font size'}
          defaultValue="3"
          onChange={(e) => handleSizeChange(e.target.value)}
          className="h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none focus:border-[#007DB7] cursor-pointer"
        >
          {SIZE_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {lang === 'vi' ? s.label : s.labelEn}
            </option>
          ))}
        </select>

        <span aria-hidden="true" className="w-px h-5 bg-slate-200 mx-0.5" />

        {/* Bold / Italic / Underline */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('bold')}
          title={lang === 'vi' ? 'In đậm' : 'Bold'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('italic')}
          title={lang === 'vi' ? 'In nghiêng' : 'Italic'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('underline')}
          title={lang === 'vi' ? 'Gạch chân' : 'Underline'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <Underline className="w-3.5 h-3.5" />
        </button>

        {/* Text Color Picker */}
        <div className="relative">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setShowColors((prev) => !prev)}
            title={lang === 'vi' ? 'Màu chữ' : 'Text color'}
            className="h-8 px-2 inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
            <span
              className="w-3 h-3 rounded-full border border-slate-300"
              style={{ backgroundColor: selectedColor }}
            />
          </button>

          {showColors && (
            <div className="absolute left-0 top-10 z-30 bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 flex items-center gap-1.5">
              {COLOR_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleColorPick(hex)}
                  aria-label={hex}
                  className="w-6 h-6 rounded-full border border-slate-200 hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: hex }}
                />
              ))}
              <label
                title={lang === 'vi' ? 'Màu tùy chỉnh' : 'Custom color'}
                className="w-6 h-6 rounded-full border border-slate-300 overflow-hidden cursor-pointer flex items-center justify-center text-[10px] font-bold text-slate-600"
              >
                +
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => handleColorPick(e.target.value)}
                  className="sr-only"
                />
              </label>
            </div>
          )}
        </div>

        <span aria-hidden="true" className="w-px h-5 bg-slate-200 mx-0.5" />

        {/* Lists & Alignment */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('insertUnorderedList')}
          title={lang === 'vi' ? 'Danh sách dấu chấm' : 'Bullet list'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <List className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('insertOrderedList')}
          title={lang === 'vi' ? 'Danh sách đánh số' : 'Numbered list'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <ListOrdered className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('justifyLeft')}
          title={lang === 'vi' ? 'Canh trái' : 'Align left'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <AlignLeft className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('justifyCenter')}
          title={lang === 'vi' ? 'Canh giữa' : 'Align center'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <AlignCenter className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => runCmd('justifyRight')}
          title={lang === 'vi' ? 'Canh phải' : 'Align right'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <AlignRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleInsertLineBreak}
          title={lang === 'vi' ? 'Xuống dòng mới' : 'New paragraph line'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>

        {allowImages && (
          <>
            <span aria-hidden="true" className="w-px h-5 bg-slate-200 mx-0.5" />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleInlineImageSelected(e.target.files?.[0])}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingImg}
              onClick={() => fileInputRef.current?.click()}
              className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#007DB7] hover:text-[#007DB7] cursor-pointer disabled:opacity-50"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#007DB7]" />
              <span>
                {uploadingImg
                  ? lang === 'vi'
                    ? 'Đang chèn...'
                    : 'Inserting...'
                  : lang === 'vi'
                    ? 'Chèn ảnh (≤ 600KB)'
                    : 'Insert Image (≤ 600KB)'}
              </span>
            </button>
          </>
        )}
      </div>

      {imgStatus && (
        <div
          className={`px-3 py-1.5 text-[11px] font-medium border-b border-slate-100 ${
            imgStatus.includes('600KB') ? 'bg-red-50 text-red-700' : 'bg-sky-50 text-[#007DB7]'
          }`}
        >
          {imgStatus}
        </div>
      )}

      {/* Editable Surface */}
      <div className="relative">
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          onBlur={emitChange}
          data-placeholder={placeholder}
          className={`${minHeightClass} max-h-[360px] overflow-y-auto p-3.5 text-sm text-slate-800 leading-relaxed focus:outline-none [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:my-1.5 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:my-1 [&_blockquote]:border-l-4 [&_blockquote]:border-[#007DB7] [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-slate-600 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-1 empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 empty:before:pointer-events-none`}
        />
      </div>
    </div>
  );
}
