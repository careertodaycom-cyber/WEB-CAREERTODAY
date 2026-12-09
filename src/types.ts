export type Language = 'vi' | 'en';

export type PageRoute = 'home' | 'about' | 'jobs' | 'services' | 'blog' | 'contact';

export type IndustryKey =
  | 'FMCG/Manufacturing'
  | 'IT/Tech'
  | 'Finance/Banking'
  | 'Logistics'
  | 'Retail/F&B'
  | 'Pharmaceutical'
  | 'Other';

export type LevelKey =
  | 'Senior/Manager'
  | 'Specialist/Engineer'
  | 'Intern/Fresher';

export type LocationKey =
  | 'TP.HCM'
  | 'Hà Nội'
  | 'Bình Dương'
  | 'Dubai/UAE'
  | 'Remote';

export type ArticleCategory =
  | 'Thị trường lao động'
  | 'Quản trị nhân sự'
  | 'Bí quyết phỏng vấn'
  | 'Sự kiện CareerToday';

export type ServiceType = 'ess' | 'online' | 'consulting';

export interface JobItem {
  id: string;
  title: string;
  titleEn?: string;
  industry: IndustryKey;
  level: LevelKey;
  location: LocationKey;
  salary: string;
  salaryEn?: string;
  posted: string;
  postedEn?: string;
  desc: string;
  descEn?: string;
  isHot: boolean;
  authorUid?: string;
  isSample?: boolean;
}

export interface ArticleItem {
  id: string;
  title: string;
  titleEn?: string;
  category: ArticleCategory;
  summary: string;
  summaryEn?: string;
  content: string;
  contentEn?: string;
  imageUrl?: string;
  publishedDate: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  authorUid?: string;
  isSample?: boolean;
}

export interface AdminEntry {
  id: string;
  email: string;
  name?: string;
  addedByUid: string;
}

export interface JobOrderEntry {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  serviceType: ServiceType;
  positionAndHeadcount: string;
  notes?: string;
  status: 'new' | 'contacted' | 'closed';
  createdAtLabel?: string;
}

export interface CvSubmissionEntry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  industry: string;
  jobId?: string;
  jobTitle?: string;
  portfolioUrl?: string;
  note?: string;
  cvFileName?: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAtLabel?: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'error';
}
