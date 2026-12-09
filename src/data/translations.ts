import type {
  ArticleCategory,
  ArticleItem,
  IndustryKey,
  JobItem,
  Language,
  LevelKey,
  LocationKey,
  ServiceType,
} from '../types';

export const INDUSTRIES: IndustryKey[] = [
  'IT/Tech',
  'Finance/Banking',
  'Logistics',
  'FMCG/Manufacturing',
  'Retail/F&B',
  'Other',
];

export const ALL_INDUSTRIES: IndustryKey[] = [
  'IT/Tech',
  'Finance/Banking',
  'Logistics',
  'FMCG/Manufacturing',
  'Retail/F&B',
  'Pharmaceutical',
  'Other',
];

export const LEVELS: LevelKey[] = [
  'Senior/Manager',
  'Specialist/Engineer',
  'Intern/Fresher',
];

export const LOCATIONS: LocationKey[] = [
  'TP.HCM',
  'Hà Nội',
  'Bình Dương',
  'Dubai/UAE',
  'Remote',
];

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Thị trường lao động',
  'Quản trị nhân sự',
  'Bí quyết phỏng vấn',
  'Sự kiện CareerToday',
];

export const INDUSTRY_LABELS: Record<IndustryKey, { vi: string; en: string }> = {
  'IT/Tech': { vi: 'Công nghệ thông tin', en: 'IT / Tech' },
  'Finance/Banking': { vi: 'Tài chính / Ngân hàng', en: 'Finance / Banking' },
  Logistics: { vi: 'Logistics / Chuỗi cung ứng', en: 'Logistics & Supply Chain' },
  'FMCG/Manufacturing': { vi: 'Hàng tiêu dùng / Sản xuất', en: 'FMCG / Manufacturing' },
  'Retail/F&B': { vi: 'Bán lẻ / Ẩm thực (F&B)', en: 'Retail / F&B' },
  Pharmaceutical: { vi: 'Dược phẩm / Y tế', en: 'Pharmaceutical' },
  Other: { vi: 'Khác', en: 'Other' },
};

export const LEVEL_LABELS: Record<LevelKey, { vi: string; en: string }> = {
  'Senior/Manager': { vi: 'Quản lý / Cấp cao', en: 'Senior / Manager' },
  'Specialist/Engineer': { vi: 'Chuyên viên / Kỹ sư', en: 'Specialist / Engineer' },
  'Intern/Fresher': { vi: 'Thực tập sinh / Mới tốt nghiệp', en: 'Intern / Fresher' },
};

export const LOCATION_LABELS: Record<LocationKey, { vi: string; en: string }> = {
  'TP.HCM': { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
  'Hà Nội': { vi: 'Hà Nội', en: 'Hanoi' },
  'Bình Dương': { vi: 'Bình Dương', en: 'Binh Duong' },
  'Dubai/UAE': { vi: 'Dubai / UAE', en: 'Dubai / UAE' },
  Remote: { vi: 'Làm việc từ xa', en: 'Remote' },
};

export const CATEGORY_LABELS: Record<ArticleCategory, { vi: string; en: string }> = {
  'Thị trường lao động': { vi: 'Thị trường lao động', en: 'Labor Market' },
  'Quản trị nhân sự': { vi: 'Quản trị nhân sự', en: 'HR Management' },
  'Bí quyết phỏng vấn': { vi: 'Bí quyết phỏng vấn', en: 'Interview Tips' },
  'Sự kiện CareerToday': { vi: 'Sự kiện CareerToday', en: 'CareerToday Events' },
};

export interface ServiceItem {
  id: ServiceType;
  index: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  detailsVi: string[];
  detailsEn: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ess',
    index: '01',
    titleVi: 'Tuyển dụng Nhân sự Cấp cao',
    titleEn: 'Executive Search and Selection',
    descVi:
      'Là đơn vị tiên phong trong lĩnh vực tuyển dụng nhân sự cấp cao, CareerToday am hiểu sâu sắc đội ngũ nhân tài từ các vị trí điều hành (CEO, CFO, COO, CIO) đến chuyên gia chuyên môn tại Việt Nam và quốc tế. Với đội ngũ tư vấn giàu kinh nghiệm cùng quy trình đánh giá chuyên sâu, chúng tôi tìm kiếm chính xác nhân sự phù hợp nhất với từng doanh nghiệp.',
    descEn:
      'As a leading Executive Search firm, CareerToday understands talent from C-level executives (CEO, CFO, COO, CIO) to specialized experts in Vietnam and internationally. With experienced recruitment consultants and a structured evaluation process, we identify the exact leadership fit for each organization.',
    detailsVi: [
      'Phạm vi vị trí: CEO, CFO, COO, CIO, Giám đốc Khối, Plant Director và Chuyên gia đầu ngành.',
      'Quy trình 5 bước chuẩn quốc tế: Khảo sát văn hóa doanh nghiệp -> Lập bản đồ nhân tài -> Phỏng vấn năng lực -> Kiểm tra tham chiếu -> Bảo hành vị trí 100%.',
      'Bảo mật tuyệt đối thông tin chiến lược của doanh nghiệp và ứng viên cấp cao.',
    ],
    detailsEn: [
      'Mandate scope: CEO, CFO, COO, CIO, Functional Directors, Plant Directors, and rare specialists.',
      '5-stage international methodology: Culture briefing -> Talent mapping -> Competency assessment -> Reference checks -> 100% placement guarantee.',
      'Strict confidentiality for both corporate leadership mandates and executive candidates.',
    ],
    image: '/src/assets/images/service_executive_search_1796636104310.jpg',
  },
  {
    id: 'online',
    index: '02',
    titleVi: 'Dịch vụ Tuyển dụng Trực tuyến',
    titleEn: 'Online Recruitment Services',
    descVi:
      'Sở hữu kho dữ liệu lớn với hơn 70.000 ứng viên tiềm năng đa ngành nghề, CareerToday ứng dụng công nghệ kết nối và sàng lọc hiện đại giúp nhà tuyển dụng nhanh chóng tìm kiếm đúng ứng viên, đúng tiêu chí tuyển dụng và đúng thời điểm.',
    descEn:
      'With a large database of over 70,000 potential candidates across multiple industries, CareerToday applies modern matching and screening workflows so employers quickly connect with the right talent at the right time.',
    detailsVi: [
      'Truy cập hơn 70.000 hồ sơ ứng viên đã được phân loại theo ngành nghề, cấp bậc và khu vực.',
      'Sàng lọc sơ bộ và đề xuất danh sách ứng viên đạt chuẩn chỉ trong 5–7 ngày làm việc.',
      'Tối ưu chi phí tuyển dụng cho nhu cầu mở rộng đội ngũ chuyên viên, kỹ sư và quản lý cấp trung.',
    ],
    detailsEn: [
      'Access 70,000+ candidate profiles categorized by industry, seniority, and geography.',
      'Pre-screened candidate shortlists delivered within 5–7 business days.',
      'Cost-effective hiring pipeline for specialists, engineers, and mid-level managers.',
    ],
    image: '/src/assets/images/service_online_recruitment_1796636105068.jpg',
  },
  {
    id: 'consulting',
    index: '03',
    titleVi: 'Tư vấn Nhân sự Toàn diện',
    titleEn: 'Comprehensive HR Consulting',
    descVi:
      'Dịch vụ Tư vấn Nhân sự của CareerToday bao quát đa dạng lĩnh vực quản trị nhân lực nhằm hỗ trợ tổ chức phát triển bền vững và gia tăng giá trị doanh nghiệp. Chúng tôi cung cấp giải pháp toàn diện gồm huấn luyện lãnh đạo, đánh giá năng lực, tư vấn hệ thống lương thưởng 3P, hỗ trợ điều phối nhân sự quốc tế và đào tạo phát triển đội ngũ.',
    descEn:
      'CareerToday HR Consulting encompasses a broad spectrum of human capital disciplines to support sustainable organizational growth. Our advisory covers executive coaching, competency assessment, 3P compensation design, overseas assignment coordination, and leadership development.',
    detailsVi: [
      'Thiết kế khung năng lực, định biên nhân sự và hệ thống lương thưởng 3P gắn liền KPI.',
      'Huấn luyện lãnh đạo kế thừa (Executive Coaching) và đánh giá đội ngũ quản lý.',
      'Hỗ trợ điều phối nhân sự quốc tế, thủ tục làm việc tại nước ngoài (Dubai/UAE, khu vực Đông Nam Á).',
    ],
    detailsEn: [
      'Competency frameworks, workforce planning, and KPI-aligned 3P compensation architecture.',
      'Executive coaching and leadership succession assessments.',
      'Cross-border talent deployment and overseas assignment coordination (Dubai/UAE, ASEAN).',
    ],
    image: '/src/assets/images/service_hr_consulting_1796636105794.jpg',
  },
];

export function localizeJob(job: JobItem, lang: Language) {
  return {
    title: lang === 'en' && job.titleEn ? job.titleEn : job.title,
    salary: lang === 'en' && job.salaryEn ? job.salaryEn : job.salary,
    posted: lang === 'en' && job.postedEn ? job.postedEn : job.posted,
    desc: lang === 'en' && job.descEn ? job.descEn : job.desc,
    industry: INDUSTRY_LABELS[job.industry]?.[lang] ?? job.industry,
    level: LEVEL_LABELS[job.level]?.[lang] ?? job.level,
    location: LOCATION_LABELS[job.location]?.[lang] ?? job.location,
  };
}

export function localizeArticle(article: ArticleItem, lang: Language) {
  return {
    title: lang === 'en' && article.titleEn ? article.titleEn : article.title,
    summary: lang === 'en' && article.summaryEn ? article.summaryEn : article.summary,
    content: lang === 'en' && article.contentEn ? article.contentEn : article.content,
    category: CATEGORY_LABELS[article.category]?.[lang] ?? article.category,
  };
}

export const UI_COPY = {
  vi: {
    nav_home: 'Trang chủ',
    nav_about: 'Giới thiệu',
    nav_jobs: 'Cơ hội nghề nghiệp',
    nav_services: 'Dịch vụ',
    nav_news: 'Blog',
    nav_contact: 'Liên hệ',
    nav_submit_cv: 'Gửi hồ sơ',
    hero_badge: 'CÔNG TY TNHH CAREERTODAY',
    hero_title: 'Đối tác Tuyển dụng Nhân sự Cấp cao',
    hero_sub:
      'Đồng hành cùng doanh nghiệp với giải pháp tuyển dụng linh hoạt từ các vị trí điều hành cấp cao (CEO, CFO, COO, CIO) đến chuyên gia trong nước và quốc tế với hơn 70.000 hồ sơ ứng viên.',
    hero_cta_jobs: 'Tìm việc làm ngay',
    hero_cta_order: 'Gửi yêu cầu tuyển dụng',
    stat_1_val: '70.000+',
    stat_1_lbl: 'Hồ sơ ứng viên',
    stat_2_val: '30+',
    stat_2_lbl: 'Khách hàng doanh nghiệp',
    quick_search_title: 'Tìm công việc phù hợp với bạn',
    quick_search_sub: 'Lọc nhanh theo vị trí, địa điểm và ngành nghề',
    quick_search_placeholder: 'Nhập chức danh, kỹ năng (VD: Golang, Sales, HRBP...)',
    quick_search_btn: 'Tìm việc làm',
    srv_title: 'Dịch vụ của chúng tôi',
    srv_sub: 'Giải pháp tuyển dụng & tư vấn nhân sự chuyên sâu chuẩn quốc tế từ CareerToday.',
    srv_cta: 'Đặt hàng dịch vụ',
    srv_detail_link: 'Xem trang Dịch vụ chi tiết',
    jobs_eyebrow: 'CỔNG THÔNG TIN VIỆC LÀM',
    jobs_title: 'Tuyển dụng nổi bật',
    jobs_list_label: 'Danh sách việc làm',
    sort_relevant: 'Phù hợp nhất',
    sort_newest: 'Cập nhật mới nhất',
    jobs_empty:
      'Hiện chưa có vị trí tuyển dụng đang mở. Vui lòng quay lại sau hoặc gửi hồ sơ trực tiếp cho đội ngũ tư vấn.',
    jobs_view_all_prefix: 'Xem tất cả',
    jobs_view_all_suffix: 'cơ hội nghề nghiệp',
    btn_post_job: 'Đăng tin tuyển dụng',
    who_title: 'Chúng tôi là ai?',
    who_p1:
      'CareerToday cung cấp các giải pháp tuyển dụng linh hoạt được thiết kế riêng để đáp ứng nhu cầu cụ thể của từng doanh nghiệp. Dịch vụ của chúng tôi bao phủ đa dạng ngành nghề và cấp bậc công việc — từ các vị trí điều hành cấp cao như CEO, CFO, COO và CIO, đến các chuyên gia trong nước và quốc tế, nhân sự chuyên môn cao, kỹ sư và lao động kỹ thuật lành nghề.',
    who_p2:
      'Bên cạnh đó, chúng tôi hợp tác cùng các đối tác uy tín trong nước và quốc tế để cung ứng và điều phối nhân sự làm việc ở nước ngoài, mang đến cơ hội phát triển sự nghiệp toàn diện cho người lao động cũng như nguồn nhân lực chất lượng cao cho doanh nghiệp.',
    who_p3:
      'Chúng tôi cam kết đồng hành cùng khách hàng trên hành trình tìm kiếm và tuyển dụng những ứng viên đạo đức, tài năng và phù hợp nhất để đóng góp vào sự phát triển bền vững của tổ chức.',
    who_vision_link: 'Tìm hiểu Tầm nhìn, Sứ mệnh & Giá trị cốt lõi',
    numbers_title: 'CareerToday qua những con số',
    num_1_val: '70 K+',
    num_1_lbl: 'Hồ sơ ứng viên',
    num_2_val: '30+',
    num_2_lbl: 'Khách hàng',
    num_3_val: '100%',
    num_3_lbl: 'Cam kết bảo hành',
    num_4_val: '20 +',
    num_4_lbl: 'Ngành nghề chuyên sâu',
    vision_label: 'Tầm nhìn của chúng tôi',
    vision_brand_lead: 'CareerToday — Luôn đồng hành bên bạn.',
    vision_text:
      'Khát vọng của chúng tôi là trở thành công ty số 1 trong lĩnh vực tuyển dụng và tư vấn chuyên nghiệp — không chỉ am hiểu sâu sắc thị trường nhân lực Việt Nam mà còn trở thành đối tác cung ứng giải pháp nhân tài toàn cầu.',
    mission_label: 'Sứ mệnh của chúng tôi',
    mission_text:
      'Với CareerToday, xây dựng một cộng đồng nghề nghiệp chuẩn mực đạo đức và thịnh vượng luôn là ưu tiên hàng đầu. Chúng tôi mang lại nhân tài tốt nhất cho doanh nghiệp, khai phá tiềm năng ứng viên, xây dựng văn hóa chuyên nghiệp và tạo sự gắn kết giữ chân nhân sự bền vững.',
    values_label: 'Giá trị cốt lõi',
    cv_tag: 'GIÁ TRỊ CỐT LỖI',
    cv_1_title: 'Trải nghiệm khách hàng khác biệt',
    cv_1: 'Thấu hiểu nhu cầu thực tế và đặt trải nghiệm khách hàng làm trọng tâm.',
    cv_2_title: 'Trung thực & Cam kết',
    cv_2: 'Trung thực, minh bạch, tôn trọng lời nói và mọi cam kết.',
    cv_3_title: 'Học hỏi & Đổi mới không ngừng',
    cv_3: 'Không ngừng học hỏi từ thực tiễn và đổi mới để dẫn đầu.',
    news_title: 'Blog',
    news_view_all: 'Xem tất cả bài viết',
    news_empty: 'Hiện chưa có bài viết mới trên Blog. Vui lòng quay lại sau.',
    btn_post_news: 'Đăng bài viết mới',
    jo_title: 'Đăng Ký Tư Vấn / Gửi Yêu Cầu Tuyển Dụng',
    jo_desc:
      'Dành riêng cho Quý doanh nghiệp có nhu cầu tuyển dụng nhân sự cấp cao hoặc tìm kiếm nhân sự kế thừa tiềm năng.',
    jo_company: 'Tên doanh nghiệp *',
    jo_person: 'Người liên hệ & Chức vụ *',
    jo_phone: 'Số điện thoại *',
    jo_email: 'Email công việc',
    jo_service: 'Dịch vụ tuyển dụng *',
    jo_pos: 'Vị trí & Số lượng cần tuyển *',
    jo_notes: 'Ghi chú yêu cầu (Ngân sách lương, thời gian dự kiến...)',
    jo_submit: 'Gửi yêu cầu tuyển dụng',
    contact_eyebrow: 'CỔNG KẾT NỐI DOANH NGHIỆP & LIÊN HỆ',
    contact_btn_cta: 'Liên hệ',
    contact_title: 'Liên hệ CareerToday Group',
    contact_company_sub: 'CÔNG TY TNHH CAREERTODAY',
    lbl_addr: 'Địa chỉ văn phòng:',
    addr_val:
      'L17-11, Tầng 17, Tòa nhà Vincom Center, 72 Lê Thánh Tôn, P. Sài Gòn, TP.HCM',
    lbl_open_maps: 'Mở Google Maps (10.77828, 106.701912)',
    lbl_hotline: 'Đường dây nóng:',
    lbl_email: 'Email:',
    lbl_website: 'Trang web:',
    lbl_platforms: 'Các nền tảng mạng xã hội:',
    lbl_fb_page: 'Trang Facebook',
  },
  en: {
    nav_home: 'Home',
    nav_about: 'About us',
    nav_jobs: 'Job opportunities',
    nav_services: 'Our service',
    nav_news: 'Blog',
    nav_contact: 'Contact',
    nav_submit_cv: 'Submit CV',
    hero_badge: 'CAREERTODAY COMPANY LIMITED',
    hero_title: 'Premier Executive Search Partner',
    hero_sub:
      'Supporting enterprises with flexible recruitment solutions from C-Level executives (CEO, CFO, COO, CIO) to domestic and international experts backed by 70,000+ candidate profiles.',
    hero_cta_jobs: 'Explore Jobs',
    hero_cta_order: 'Submit Job Order',
    stat_1_val: '70,000+',
    stat_1_lbl: 'Candidate Profiles',
    stat_2_val: '30+',
    stat_2_lbl: 'Corporate Clients',
    quick_search_title: 'Find the right job for you',
    quick_search_sub: 'Filter quickly by role, location, and industry',
    quick_search_placeholder: 'Enter job title, skill (e.g., Golang, Sales, HRBP...)',
    quick_search_btn: 'Search Jobs',
    srv_title: 'Our Services',
    srv_sub:
      'Comprehensive executive search, online recruitment, and HR consulting solutions from CareerToday.',
    srv_cta: 'Request Service',
    srv_detail_link: 'View Detailed Services',
    jobs_eyebrow: 'CAREERTODAY JOB PORTAL',
    jobs_title: 'Featured Opportunities',
    jobs_list_label: 'Open Positions',
    sort_relevant: 'Most Relevant',
    sort_newest: 'Latest Updated',
    jobs_empty:
      'There are currently no open positions listed. Please check back soon or submit your CV directly to our advisory team.',
    jobs_view_all_prefix: 'View all',
    jobs_view_all_suffix: 'job opportunities',
    btn_post_job: 'Post a New Job',
    who_title: 'Who we are?',
    who_p1:
      'CareerToday provides flexible recruitment solutions tailored to meet the specific needs of each business. Our services cover a wide range of industries and job levels — from executive positions such as CEO, CFO, COO, and CIO, to domestic and international experts, high-level professionals, engineers, and skilled technical workers.',
    who_p2:
      'In addition, we collaborate with reputable local and international partners to supply and dispatch personnel for overseas assignments, offering comprehensive career development opportunities for workers and high-quality human resources for enterprises.',
    who_p3:
      'We are committed to accompanying our clients in finding and recruiting ethical, talented, and best-fit candidates who contribute to sustainable organizational growth.',
    who_vision_link: 'Explore Vision, Mission & Core Values',
    numbers_title: 'CareerToday in Numbers',
    num_1_val: '70 K+',
    num_1_lbl: 'Candidates',
    num_2_val: '30+',
    num_2_lbl: 'Clients',
    num_3_val: '100%',
    num_3_lbl: 'Placement Guarantee',
    num_4_val: '20 +',
    num_4_lbl: 'Specialized Industries',
    vision_label: 'Our Vision',
    vision_brand_lead: 'CareerToday — Be your hand, by your side.',
    vision_text:
      "Our aspiration is to become the No.1 recruitment and professional consulting firm—not only deeply understanding Vietnam's human resource market but also serving as a trusted global talent solutions partner.",
    mission_label: 'Our Mission',
    mission_text:
      'For CareerToday, building an ethical and prosperous career community is our top priority. We deliver top talent to enterprises, unlock candidate potential, build a professional culture, and foster sustainable retention.',
    values_label: 'Core Values',
    cv_tag: 'CORE VALUE',
    cv_1_title: 'Distinctive Client Experience',
    cv_1: 'Deeply understand client challenges and place customer experience at the center.',
    cv_2_title: 'Integrity & Commitment',
    cv_2: 'Act with honesty, transparency, and honor every word and commitment.',
    cv_3_title: 'Continuous Learning & Innovation',
    cv_3: 'Continuously learn from real practice and innovate to lead.',
    news_title: 'Blog',
    news_view_all: 'View all articles',
    news_empty: 'There are currently no new Blog articles. Please check back later.',
    btn_post_news: 'Publish New Post',
    jo_title: 'Register Consultation / Submit Job Order',
    jo_desc:
      'Exclusively for corporate clients seeking Executive Search Service (ESS) or high-potential succession talent.',
    jo_company: 'Company Name *',
    jo_person: 'Contact Person & Title *',
    jo_phone: 'Phone Number *',
    jo_email: 'Work Email',
    jo_service: 'Recruitment Service *',
    jo_pos: 'Position & Headcount *',
    jo_notes: 'Additional Notes (Salary budget, expected timeline...)',
    jo_submit: 'Submit Job Order',
    contact_eyebrow: 'ENTERPRISE PORTAL & CONTACT',
    contact_btn_cta: 'Contact Us',
    contact_title: 'Contact CareerToday Group',
    contact_company_sub: 'CAREERTODAY COMPANY LIMITED',
    lbl_addr: 'Office Address:',
    addr_val:
      'L17-11, Floor 17, Vincom Center, 72 Le Thanh Ton, Saigon Ward, HCMC',
    lbl_open_maps: 'Open Google Maps (10.77828, 106.701912)',
    lbl_hotline: 'Hotline:',
    lbl_email: 'Email:',
    lbl_website: 'Website:',
    lbl_platforms: 'Official Social Channels:',
    lbl_fb_page: 'Facebook Page',
  },
} as const;
