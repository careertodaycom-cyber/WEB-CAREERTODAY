import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SERVICES, UI_COPY } from '../data/translations';
import type { Language, ServiceType } from '../types';

interface ContactSectionProps {
  lang: Language;
  variant?: 'home' | 'contact';
  onOpenJobOrderPage?: () => void;
  selectedService: ServiceType;
  onSelectService: (srv: ServiceType) => void;
  onSubmitJobOrder: (payload: {
    companyName: string;
    contactPerson: string;
    phone: string;
    email: string;
    serviceType: ServiceType;
    positionAndHeadcount: string;
    notes: string;
  }) => Promise<void>;
}

export function ContactSection({
  lang,
  variant = 'contact',
  onOpenJobOrderPage,
  selectedService,
  onSelectService,
  onSubmitJobOrder,
}: ContactSectionProps) {
  const copy = UI_COPY[lang];
  const companyInputRef = useRef<HTMLInputElement>(null);

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>(selectedService);
  const [positionAndHeadcount, setPositionAndHeadcount] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [officeImgErr, setOfficeImgErr] = useState(false);

  useEffect(() => {
    setServiceType(selectedService);
  }, [selectedService]);

  const handleBannerOrderClick = () => {
    if (onOpenJobOrderPage) {
      onOpenJobOrderPage();
      return;
    }
    document.getElementById('job-order-form')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => companyInputRef.current?.focus(), 350);
  };

  const handleScrollToContactCard = () => {
    document.getElementById('contact-details')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanCompany = companyName.trim();
    const cleanPerson = contactPerson.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanPos = positionAndHeadcount.trim();

    if (cleanCompany.length < 2 || cleanPerson.length < 2 || cleanPos.length < 2) {
      setFormError(
        lang === 'vi'
          ? 'Vui lòng điền đầy đủ Tên doanh nghiệp, Người liên hệ và Vị trí cần tuyển.'
          : 'Please complete Company Name, Contact Person, and Position.'
      );
      return;
    }

    if (!/^[0-9+\-\s().]{6,30}$/.test(cleanPhone)) {
      setFormError(
        lang === 'vi'
          ? 'Số điện thoại không hợp lệ (6–30 ký tự số).'
          : 'Please enter a valid phone number (6–30 characters).'
      );
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError(
        lang === 'vi' ? 'Địa chỉ email không đúng định dạng.' : 'Invalid email address format.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitJobOrder({
        companyName: cleanCompany,
        contactPerson: cleanPerson,
        phone: cleanPhone,
        email: cleanEmail,
        serviceType,
        positionAndHeadcount: cleanPos,
        notes: notes.trim(),
      });
      setSubmitted(true);
      setCompanyName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setPositionAndHeadcount('');
      setNotes('');
    } catch {
      setFormError(
        lang === 'vi'
          ? 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi +84 877 699 759.'
          : 'Unable to submit right now. Please retry or call +84 877 699 759.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-50/70">
      {/* Compact Enterprise Banner shown only on Home */}
      {variant === 'home' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071121] via-[#07182B] to-[#00507A] p-8 sm:p-10 lg:p-12 text-white shadow-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#007DB7]/25 blur-3xl"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#F87171]">
                  {copy.contact_eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold leading-tight tracking-tight text-white text-balance">
                  {copy.jo_title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {copy.jo_desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleBannerOrderClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-xl shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.hero_cta_order}</span>
                </button>

                <button
                  type="button"
                  onClick={handleScrollToContactCard}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{copy.contact_btn_cta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Info Card + Map Grid */}
      <div
        id="contact-details"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          variant === 'home' ? 'pt-10 lg:pt-12 pb-16 lg:pb-20' : 'pt-12 lg:pt-14'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {copy.contact_title}
                </h3>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#D71920]">
                  {copy.contact_company_sub}
                </p>
              </div>

              <div className="space-y-4 mt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-[#D71920] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900">{copy.lbl_addr}</div>
                    <p className="text-slate-600 leading-relaxed mt-0.5">{copy.addr_val}</p>
                    <a
                      href="https://www.google.com/maps?q=10.77828,106.701912"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007DB7] hover:text-[#005F8C] mt-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{copy.lbl_open_maps}</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#007DB7] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">{copy.lbl_hotline}</span>{' '}
                    <a
                      href="tel:+84877699759"
                      className="font-bold text-[#007DB7] hover:underline tabular-nums ml-1"
                    >
                      +84 877 699 759
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-[#D71920] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">{copy.lbl_email}</span>{' '}
                    <a
                      href="mailto:hr@careertoday.com.vn"
                      className="font-medium text-slate-700 hover:text-[#007DB7] ml-1"
                    >
                      hr@careertoday.com.vn
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#007DB7] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">{copy.lbl_website}</span>{' '}
                    <a
                      href="https://careertoday.com.vn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#007DB7] hover:underline ml-1"
                    >
                      https://careertoday.com.vn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {copy.lbl_platforms}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.facebook.com/CareerTodayVn?locale=vi_VN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-bold text-white bg-[#1877F2] hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap"
                >
                  {copy.lbl_fb_page}
                </a>
                <a
                  href="https://www.linkedin.com/company/career-today/home/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-bold text-white bg-[#0A66C2] hover:bg-[#084d94] rounded-xl transition-colors whitespace-nowrap"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.tiktok.com/@careertodayy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-bold text-white bg-[#071121] hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100 min-h-[380px] lg:min-h-[460px] flex">
            <iframe
              src={`https://maps.google.com/maps?q=10.77828,106.701912&hl=${lang}&z=17&output=embed`}
              title="CareerToday Group Office Location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] lg:min-h-[460px] border-0"
            />
          </div>
        </div>
      </div>

      {/* Employer Job Order Consultation Form + Office Showcase (Full Contact Page only) */}
      {variant === 'contact' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pb-20">
        <div
          id="job-order-form"
          className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 bg-gradient-to-br from-[#071121] via-[#07182B] to-[#00507A] text-white flex flex-col justify-between">
            {!officeImgErr && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src="/src/assets/images/contact_vincom_office_1796637321923.jpg"
                  alt="CareerToday Consulting Suite at Vincom Center Ho Chi Minh City"
                  referrerPolicy="no-referrer"
                  onError={() => setOfficeImgErr(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-7 sm:p-8 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F87171]">
                {copy.contact_eyebrow}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-white">
                {copy.jo_title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{copy.jo_desc}</p>
              <div className="pt-4 border-t border-white/15 text-xs text-slate-300 space-y-1">
                <div className="font-semibold text-white">CAREERTODAY COMPANY LIMITED</div>
                <div>MST 0317786199 · Vincom Center, 72 Lê Thánh Tôn</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                <CheckCircle2 className="w-11 h-11 text-emerald-600" />
                <div className="space-y-1.5 max-w-md">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {lang === 'vi'
                      ? 'Đã tiếp nhận yêu cầu tư vấn tuyển dụng'
                      : 'Consultation Request Received'}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi'
                      ? 'Chuyên viên tư vấn cấp cao của CareerToday sẽ liên hệ lại với Quý doanh nghiệp trong vòng 24 giờ làm việc.'
                      : 'A senior CareerToday consultant will contact your team within 24 business hours.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#007DB7] hover:bg-[#005F8C] rounded-xl cursor-pointer"
                >
                  {lang === 'vi' ? 'Gửi thêm yêu cầu khác' : 'Submit Another Request'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_company}
                    </label>
                    <input
                      ref={companyInputRef}
                      type="text"
                      required
                      maxLength={160}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_person}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={140}
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_phone}
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+84 ..."
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_email}
                    </label>
                    <input
                      type="email"
                      maxLength={180}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_service}
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => {
                        const val = e.target.value as ServiceType;
                        setServiceType(val);
                        onSelectService(val);
                      }}
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {lang === 'vi' ? s.titleVi : s.titleEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {copy.jo_pos}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={positionAndHeadcount}
                      onChange={(e) => setPositionAndHeadcount(e.target.value)}
                      placeholder={
                        lang === 'vi'
                          ? 'VD: 01 CFO / 02 Senior Tech Lead'
                          : 'e.g., 1 CFO / 2 Tech Leads'
                      }
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {copy.jo_notes}
                  </label>
                  <textarea
                    rows={3}
                    maxLength={2000}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#007DB7]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3 text-sm font-bold text-white bg-[#D71920] hover:bg-[#B31218] rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting
                    ? lang === 'vi'
                      ? 'Đang gửi...'
                      : 'Submitting...'
                    : copy.jo_submit}
                </button>
              </form>
            )}
          </div>
        </div>
        </div>
      )}
    </section>
  );
}
