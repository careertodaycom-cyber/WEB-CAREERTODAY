import type { ArticleItem, JobItem } from '../types';

export const SAMPLE_JOBS: JobItem[] = [
  {
    id: 'sample-cfo-fmcg',
    title: 'Giám đốc Tài chính (CFO) – Tập đoàn FMCG',
    titleEn: 'Chief Financial Officer (CFO) – FMCG Group',
    industry: 'Finance/Banking',
    level: 'Senior/Manager',
    location: 'TP.HCM',
    salary: '120 – 160 triệu VNĐ/tháng',
    salaryEn: '$5,000 – $6,800 / month',
    posted: 'Cập nhật tuần này',
    postedEn: 'Updated this week',
    isHot: true,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Điều hành toàn bộ chiến lược tài chính, kiểm soát ngân sách, dòng tiền và cấu trúc vốn cho hệ thống sản xuất – phân phối đa kênh.
• Làm việc trực tiếp cùng Hội đồng Quản trị và CEO trong kế hoạch mở rộng nhà máy và huy động vốn chiến lược.
• Chuẩn hóa báo cáo quản trị IFRS, kiểm soát rủi ro thuế và tối ưu hóa biên lợi nhuận từng dòng sản phẩm.

YÊU CẦU CÔNG VIỆC:
• Tối thiểu 10 năm kinh nghiệm trong lĩnh vực tài chính doanh nghiệp, trong đó ít nhất 4 năm ở vị trí CFO hoặc Finance Director tại doanh nghiệp sản xuất/FMCG.
• Sở hữu chứng chỉ CPA, ACCA hoặc MBA; giao tiếp tiếng Anh thành thạo trong môi trường hội đồng quản trị.

QUYỀN LỢI:
• Gói đãi ngộ cạnh tranh kèm thưởng KPI theo EBITDA và quyền chọn cổ phần (ESOP).`,
    descEn: `RESPONSIBILITIES:
• Lead overall financial strategy, treasury, capital allocation, and FP&A across multi-channel manufacturing and distribution operations.
• Partner directly with the Board of Directors and CEO on plant expansion and strategic financing initiatives.
• Standardize management reporting (IFRS), tax governance, and SKU-level margin optimization.

REQUIREMENTS:
• Minimum 10 years of corporate finance experience, including 4+ years as CFO or Finance Director in FMCG or manufacturing.
• CPA, ACCA, or MBA preferred; executive-level fluency in English.

BENEFITS:
• Competitive executive package with EBITDA performance bonus and ESOP eligibility.`,
  },
  {
    id: 'sample-vp-engineering',
    title: 'Trưởng bộ phận Kỹ thuật Phần mềm (VP of Engineering)',
    titleEn: 'VP of Engineering – Enterprise SaaS Platform',
    industry: 'IT/Tech',
    level: 'Senior/Manager',
    location: 'TP.HCM',
    salary: '$4,500 – $6,500 / tháng',
    salaryEn: '$4,500 – $6,500 / month',
    posted: 'Cập nhật tuần này',
    postedEn: 'Updated this week',
    isHot: true,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Dẫn dắt tổ chức kỹ thuật quy mô 60+ kỹ sư (Backend, Cloud, Data và QA) xây dựng nền tảng quản trị doanh nghiệp.
• Thiết lập chuẩn mực kiến trúc hệ thống, quy trình CI/CD, bảo mật dữ liệu và lộ trình phát triển năng lực đội ngũ Engineering Managers.

YÊU CẦU CÔNG VIỆC:
• 8+ năm phát triển hệ thống phân tán và tối thiểu 3 năm quản lý nhiều squad kỹ thuật đồng thời.
• Am hiểu sâu kiến trúc Cloud (GCP/AWS), microservices và quản trị hiệu suất đội ngũ công nghệ.

QUYỀN LỢI:
• Thưởng hiệu suất 2 lần/năm, bảo hiểm sức khỏe cao cấp cho cả gia đình, ngân sách đào tạo quốc tế.`,
    descEn: `RESPONSIBILITIES:
• Lead a 60+ person engineering organization across Backend, Cloud Platform, Data, and QA for an enterprise B2B SaaS suite.
• Establish architectural governance, CI/CD velocity benchmarks, security posture, and career ladders for Engineering Managers.

REQUIREMENTS:
• 8+ years in distributed software engineering with 3+ years leading multi-squad engineering teams.
• Deep expertise in cloud-native architecture (GCP/AWS) and engineering productivity metrics.

BENEFITS:
• Bi-annual performance bonus, comprehensive family healthcare, and executive learning stipend.`,
  },
  {
    id: 'sample-plant-director',
    title: 'Giám đốc Nhà máy Sản xuất Tự động hóa',
    titleEn: 'Plant Director – Automated Manufacturing',
    industry: 'FMCG/Manufacturing',
    level: 'Senior/Manager',
    location: 'Bình Dương',
    salary: '90 – 130 triệu VNĐ/tháng',
    salaryEn: '$3,800 – $5,400 / month',
    posted: '3 ngày trước',
    postedEn: '3 days ago',
    isHot: true,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Chịu trách nhiệm toàn diện hoạt động vận hành nhà máy 450 nhân sự, năng suất dây chuyền, chất lượng ISO và an toàn lao động (HSE).
• Triển khai các chương trình Lean Six Sigma nhằm giảm tỷ lệ phế phẩm và tối ưu chi phí vận hành đơn vị.

YÊU CẦU CÔNG VIỆC:
• Tốt nghiệp Đại học chuyên ngành Cơ khí, Tự động hóa hoặc Quản lý Công nghiệp.
• Tối thiểu 7 năm kinh nghiệm quản lý sản xuất quy mô lớn tại các nhà máy FDI.`,
    descEn: `RESPONSIBILITIES:
• Direct end-to-end plant operations for a 450-employee facility covering throughput, ISO quality compliance, and HSE standards.
• Drive Lean Six Sigma initiatives to reduce scrap rates and unit conversion costs.

REQUIREMENTS:
• Bachelor’s degree in Mechanical Engineering, Automation, or Industrial Management.
• 7+ years of senior plant management experience within FDI manufacturing environments.`,
  },
  {
    id: 'sample-supply-chain-mgr',
    title: 'Quản lý Chuỗi cung ứng Quốc tế (Supply Chain Manager)',
    titleEn: 'International Supply Chain Manager',
    industry: 'Logistics',
    level: 'Senior/Manager',
    location: 'Dubai/UAE',
    salary: '$4,200 – $5,800 / tháng (Net + Nhà ở)',
    salaryEn: '$4,200 – $5,800 / month (Tax-free + Housing)',
    posted: '5 ngày trước',
    postedEn: '5 days ago',
    isHot: true,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Điều phối mạng lưới vận tải biển/hàng không, thủ tục hải quan và trung tâm phân phối khu vực Trung Đông – Đông Nam Á.
• Đàm phán hợp đồng với các hãng tàu, 3PL và tối ưu chỉ số tồn kho đa kho bãi.

YÊU CẦU CÔNG VIỆC:
• Kinh nghiệm 5+ năm quản trị chuỗi cung ứng xuất nhập khẩu; tiếng Anh giao tiếp và đàm phán xuất sắc.
• Sẵn sàng làm việc dài hạn tại Dubai (được hỗ trợ visa, vé máy bay khứ hồi và chỗ ở tiêu chuẩn).`,
    descEn: `RESPONSIBILITIES:
• Orchestrate ocean/air freight corridors, customs clearance, and regional distribution hubs linking Southeast Asia and MENA.
• Negotiate carrier and 3PL SLAs while optimizing multi-warehouse inventory turnover.

REQUIREMENTS:
• 5+ years managing cross-border supply chains; fluent business English negotiation skills.
• Open to relocation to Dubai, UAE (full visa sponsorship, housing allowance, and annual flight tickets provided).`,
  },
  {
    id: 'sample-medical-affairs',
    title: 'Chuyên viên Cao cấp Đăng ký Thuốc & Pháp chế Dược',
    titleEn: 'Senior Regulatory Affairs Specialist (Pharma)',
    industry: 'Pharmaceutical',
    level: 'Specialist/Engineer',
    location: 'Hà Nội',
    salary: '38 – 52 triệu VNĐ/tháng',
    salaryEn: '$1,600 – $2,200 / month',
    posted: '1 tuần trước',
    postedEn: '1 week ago',
    isHot: false,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Chuẩn bị hồ sơ ACTD, theo dõi tiến độ xét duyệt lưu hành thuốc mới và gia hạn số đăng ký với Cục Quản lý Dược.
• Phối hợp chặt chẽ cùng bộ phận QA/QC và đối tác sản xuất châu Âu cập nhật thay đổi quy định pháp chế.

YÊU CẦU CÔNG VIỆC:
• Tốt nghiệp Dược sĩ Đại học; 4+ năm kinh nghiệm Regulatory Affairs tại công ty dược đa quốc gia.`,
    descEn: `RESPONSIBILITIES:
• Prepare ACTD dossiers, track new drug approvals, and manage license renewals with the Drug Administration of Vietnam.
• Collaborate with QA/QC teams and European manufacturing partners on regulatory compliance updates.

REQUIREMENTS:
• Bachelor of Pharmacy; 4+ years of Regulatory Affairs experience in multinational pharma companies.`,
  },
  {
    id: 'sample-retail-ops',
    title: 'Chuyên viên Phát triển Mạng lưới Bán lẻ & F&B',
    titleEn: 'Retail Network & Store Expansion Specialist',
    industry: 'Retail/F&B',
    level: 'Specialist/Engineer',
    location: 'Remote',
    salary: '28 – 40 triệu VNĐ/tháng',
    salaryEn: '$1,200 – $1,700 / month',
    posted: '1 tuần trước',
    postedEn: '1 week ago',
    isHot: false,
    isSample: true,
    desc: `MÔ TẢ CÔNG VIỆC:
• Khảo sát mặt bằng chiến lược, phân tích lưu lượng khách hàng và lập mô hình hoàn vốn (ROI) cho chuỗi cửa hàng mới.
• Đàm phán điều khoản thuê dài hạn với chủ đầu tư trung tâm thương mại tại TP.HCM và Hà Nội.

YÊU CẦU CÔNG VIỆC:
• 3+ năm kinh nghiệm Retail Leasing hoặc Business Development ngành F&B/Bán lẻ.`,
    descEn: `RESPONSIBILITIES:
• Conduct site feasibility assessments, foot-traffic modeling, and store payback projections for retail expansion.
• Negotiate commercial lease agreements with Grade-A shopping mall operators in HCMC and Hanoi.

REQUIREMENTS:
• 3+ years of experience in retail leasing or F&B business development.`,
  },
];

export const SAMPLE_ARTICLES: ArticleItem[] = [
  {
    id: 'sample-executive-hiring-2026',
    title: 'Xu hướng tuyển dụng Nhân sự Cấp cao tại Việt Nam 2026: Chuyển dịch từ "Tìm người giỏi" sang "Tìm người dẫn dắt chuyển đổi"',
    titleEn: '2026 Vietnam Executive Search Trends: Shifting from Technical Competence to Transformation Leadership',
    category: 'Thị trường lao động',
    summary:
      'Hội đồng quản trị các doanh nghiệp sản xuất, công nghệ và tài chính đang ưu tiên những lãnh đạo có năng lực tái cấu trúc vận hành, quản trị dòng tiền kỷ luật và dẫn dắt đội ngũ đa thế hệ.',
    summaryEn:
      'Boards across manufacturing, tech, and finance are prioritizing executives who pair disciplined P&L stewardship with cross-generational transformation capability.',
    publishedDate: '18/11/2026',
    imageUrl: '/src/assets/images/blog_hr_insights_1796636105670.jpg',
    isSample: true,
    metaTitle: 'Xu hướng tuyển dụng nhân sự cấp cao Việt Nam 2026 | CareerToday',
    metaDescription: 'Phân tích thị trường Executive Search Việt Nam và tiêu chí lựa chọn C-Level của doanh nghiệp.',
    metaKeywords: 'headhunting, executive search, tuyển dụng cấp cao, CareerToday',
    content: `<h3>1. Bài toán lãnh đạo trong giai đoạn tối ưu hiệu suất</h3>
<p>Trong năm 2026, nhu cầu tuyển dụng các vị trí điều hành cấp cao (CEO, CFO, COO, Plant Director) tại Việt Nam không còn chạy theo tốc độ mở rộng nóng mà tập trung vào chất lượng tăng trưởng bền vững. Doanh nghiệp tìm kiếm những nhà lãnh đạo có khả năng thiết lập kỷ luật vận hành, chuẩn hóa dữ liệu tài chính và kiểm soát biên lợi nhuận thực chất.</p>
<h3>2. Năng lực đánh giá văn hóa trở thành tiêu chí quyết định</h3>
<p>Theo thống kê nội bộ từ hơn 350 khách hàng doanh nghiệp của CareerToday, gần 68% trường hợp lãnh đạo rời vị trí trong 12 tháng đầu không xuất phát từ thiếu hụt chuyên môn, mà do lệch pha về tốc độ ra quyết định và văn hóa tổ chức với Ban điều hành hiện hữu.</p>
<h3>3. Vai trò của đối tác Executive Search chuyên sâu</h3>
<p>Quy trình săn đầu người hiện đại đòi hỏi sự thẩm định đa chiều: từ phân tích thành tích định lượng trong 3–5 năm gần nhất đến đối chiếu tham chiếu kín với các cộng sự từng làm việc trực tiếp. Đó cũng là lý do CareerToday áp dụng khung đánh giá năng lực 360 độ cùng chính sách bảo hành vị trí lên đến 90 ngày.</p>`,
    contentEn: `<h3>1. Leadership Priorities in an Efficiency-First Cycle</h3>
<p>Across Vietnam in 2026, executive hiring for C-suite and Plant Director roles has pivoted from rapid expansion toward disciplined unit economics. Boards increasingly seek leaders capable of instilling operational rigor, clean financial governance, and resilient margin execution.</p>
<h3>2. Cultural Alignment as the Primary Retention Driver</h3>
<p>Insights from CareerToday’s engagements with over 350 corporate clients reveal that nearly 68% of early executive departures stem from misalignment in decision velocity and leadership culture rather than functional capability gaps.</p>
<h3>3. Structured Executive Search Methodology</h3>
<p>Modern executive selection requires multi-angle verification: auditing quantified P&L outcomes alongside confidential 360-degree peer references, backed by CareerToday’s 90-day placement guarantee.</p>`,
  },
  {
    id: 'sample-3p-compensation',
    title: 'Xây dựng hệ thống lương thưởng 3P: Làm sao để giữ chân nhân sự chủ chốt mà không phình quỹ lương?',
    titleEn: 'Designing a 3P Compensation Architecture That Retains Top Talent Without Inflating Payroll',
    category: 'Quản trị nhân sự',
    summary:
      'Phương pháp trả lương theo Vị trí (Position), Năng lực (Person) và Kết quả (Performance) giúp doanh nghiệp phân bổ ngân sách nhân sự công bằng và thúc đẩy hiệu suất thực tế.',
    summaryEn:
      'Balancing Position, Person, and Performance pay pillars enables organizations to allocate payroll fairly while rewarding measurable impact.',
    publishedDate: '04/11/2026',
    isSample: true,
    content: `<h3>Hiểu đúng bản chất của 3P</h3>
<p>Hệ thống lương 3P kết hợp ba thành tố: <strong>P1 (Position)</strong> phản ánh giá trị công việc và mức độ ảnh hưởng đến kết quả kinh doanh; <strong>P2 (Person)</strong> ghi nhận năng lực chuyên môn và độ thành thạo của cá nhân; <strong>P3 (Performance)</strong> gắn trực tiếp với KPI/OKR đạt được theo chu kỳ.</p>
<h3>Lộ trình triển khai thực tế trong 90 ngày</h3>
<ul>
<li>Chuẩn hóa mô tả công việc và thang điểm định giá vị trí (Job Evaluation) cho toàn bộ khối quản lý và chuyên môn.</li>
<li>Xây dựng khung năng lực lõi (Core & Functional Competencies) gắn với từng bậc nghề nghiệp.</li>
<li>Thiết kế cơ chế thưởng biến đổi minh bạch dựa trên kết quả bộ phận và đóng góp cá nhân.</li>
</ul>`,
    contentEn: `<h3>The Three Pillars of 3P Total Rewards</h3>
<p>A 3P structure aligns <strong>P1 (Position)</strong> job grading with market benchmarks, <strong>P2 (Person)</strong> competency progression, and <strong>P3 (Performance)</strong> variable incentives tied directly to measurable KPIs.</p>
<h3>Practical 90-Day Rollout</h3>
<ul>
<li>Standardize role descriptions and objective Job Evaluation matrices across managerial and specialist bands.</li>
<li>Define clear functional competency rubrics for transparent career progression.</li>
<li>Link variable bonus pools to audited business unit and individual outcomes.</li>
</ul>`,
  },
  {
    id: 'sample-c-level-interview',
    title: '5 câu hỏi chiến lược ứng viên cấp quản lý cần chuẩn bị trước buổi phỏng vấn cùng Hội đồng Quản trị',
    titleEn: '5 Strategic Questions Senior Candidates Should Prepare Before a Board Interview',
    category: 'Bí quyết phỏng vấn',
    summary:
      'Ở cấp độ quản lý và điều hành, cách bạn đặt câu hỏi về bài toán 90 ngày đầu tiên quan trọng không kém những thành tích bạn trình bày trong CV.',
    summaryEn:
      'At the executive level, how you interrogate the first 90-day mandate matters just as much as the achievements on your CV.',
    publishedDate: '22/10/2026',
    isSample: true,
    content: `<h3>Chuyển tâm thế từ "trả lời" sang "đồng kiến tạo"</h3>
<p>Buổi phỏng vấn cấp cao là cuộc đối thoại ngang hàng giữa người giải quyết vấn đề và Hội đồng Quản trị. Dưới đây là 5 câu hỏi giúp bạn chứng minh tư duy chiến lược:</p>
<ul>
<li>Đâu là điểm nghẽn lớn nhất trong vận hành hoặc tăng trưởng cần được tháo gỡ trong 90 ngày đầu tiên?</li>
<li>Những chỉ số thành công (metrics) nào sẽ chứng minh vai trò này tạo ra tác động rõ rệt sau 12 tháng?</li>
<li>Cơ cấu đội ngũ kế thừa hiện tại ra sao và mức độ sẵn sàng cho chuyển đổi của các trưởng bộ phận?</li>
</ul>`,
    contentEn: `<h3>Shifting from Interviewee to Strategic Peer</h3>
<p>Executive interviews evaluate how you frame ambiguity and align stakeholders. Prepare concise, high-signal questions on:</p>
<ul>
<li>Which operational or commercial bottleneck requires decisive resolution in the first 90 days?</li>
<li>What audited metrics define unmistakable success at the 12-month mark?</li>
<li>How ready is the existing leadership bench for the upcoming transformation agenda?</li>
</ul>`,
  },
];
