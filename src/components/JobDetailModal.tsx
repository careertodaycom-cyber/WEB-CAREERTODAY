import { Edit3, Trash2, X } from 'lucide-react';
import { localizeJob } from '../data/translations';
import type { JobItem, Language } from '../types';
import { renderRichContent } from '../utils/formatting';

interface JobDetailModalProps {
  job: JobItem | null;
  onClose: () => void;
  lang: Language;
  onApplyJob: (job: JobItem) => void;
  isAdmin: boolean;
  onEditJob: (job: JobItem) => void;
  onDeleteJob: (job: JobItem) => void;
}

export function JobDetailModal({
  job,
  onClose,
  lang,
  onApplyJob,
  isAdmin,
  onEditJob,
  onDeleteJob,
}: JobDetailModalProps) {
  if (!job) return null;

  const item = localizeJob(job, lang);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#007DB7]">{item.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{item.location}</span>
              <span aria-hidden="true">·</span>
              <span>{item.level}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
              {item.title}
            </h2>
            <div className="text-sm font-bold text-[#D71920] tabular-nums">
              {item.salary}
              <span className="text-slate-400 font-normal ml-2">· {item.posted}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 shrink-0 cursor-pointer"
            aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">{renderRichContent(item.desc)}</div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isAdmin && !job.isSample && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditJob(job);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Sửa tin' : 'Edit'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteJob(job)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-700 bg-white border border-red-200 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Xóa' : 'Delete'}</span>
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onApplyJob(job);
            }}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B31218] rounded-lg cursor-pointer ml-auto"
          >
            {lang === 'vi' ? 'Ứng tuyển vị trí này' : 'Apply for This Role'}
          </button>
        </div>
      </div>
    </div>
  );
}
