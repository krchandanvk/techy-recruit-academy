// Career scope shown on course pages and in the brochure (/brochure).
// Salary figures are approximate market ranges (CTC per year, INR) taken from
// public, self-reported sources. Always show them with the source and date.
// Companies are examples of employers that hire for these roles, not placement promises.

export interface Bi { hi: string; en: string }

export interface RoleCtc {
  title: string;
  fresher: string; // 0-1 yr
  mid: string;     // ~3 yrs
  senior: string;  // 5+ yrs
}

export interface Source { label: string; url: string; asOf: string }

export interface CareerScope {
  whyItHelps: Bi[];
  roles: string[];
  ctc?: RoleCtc[];
  ctcNote?: Bi;
  companyTypes: string[];
  exampleCompanies?: string[];
  cities: string[];
  growth: Bi[];
  sources: Source[];
}

const METRO = ["Bengaluru", "Hyderabad", "Pune", "Delhi NCR (Gurugram, Noida)", "Mumbai", "Chennai"];

export const CAREER_SCOPE: Record<number, CareerScope> = {
  1: {
    whyItHelps: [
      { hi: "Har job mein AI se kaam 2-3x tez: emails, reports, research, content.", en: "Do everyday work 2-3x faster with AI: emails, reports, research, content." },
      { hi: "Interview mein 50-prompt library dikha sakte ho: proof of skill.", en: "Show your 50-prompt library in interviews as proof of skill." },
      { hi: "AI Content, Prompt Specialist jaise naye roles ke liye base.", en: "A base for new roles like AI Content and Prompt Specialist." },
    ],
    roles: ["Prompt Engineer / Prompt Specialist", "AI Content Writer", "AI Operations / AI Trainer (data labelling, evaluation)", "Marketing Executive (AI tools)", "Har role mein AI-skilled professional"],
    ctc: [
      { title: "Prompt Engineer", fresher: "₹3 - 5 L", mid: "₹6 - 12 L", senior: "₹10 L+" },
    ],
    ctcNote: { hi: "Pure 'Prompt Engineer' jobs kam hain; zyada fayda existing role mein AI skill jodne se milta hai.", en: "Pure 'Prompt Engineer' openings are few; most value comes from adding AI skill to your existing role." },
    companyTypes: ["AI startups", "IT services aur consulting", "Content aur digital marketing agencies", "EdTech", "AI data / evaluation companies"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: AI content assistant, junior prompt roles.", en: "0-1 yr: AI content assistant, junior prompt roles." },
      { hi: "2-4 saal: Prompt engineer, AI specialist (evaluation, API basics).", en: "2-4 yrs: Prompt engineer, AI specialist (evaluation, API basics)." },
      { hi: "5+ saal: AI product / automation lead; coding seekho to AI Engineer.", en: "5+ yrs: AI product or automation lead; learn coding to become an AI Engineer." },
    ],
    sources: [
      { label: "AmbitionBox via Simplilearn: Prompt Engineer avg ~₹6.2 L, middle half ₹4.2-6.25 L", url: "https://www.simplilearn.com/career-roadmap/prompt-engineer-india", asOf: "Oct 2026" },
      { label: "Scaler: fresher ₹3-5 L, mid ₹6-12 L", url: "https://www.scaler.com/blog/?p=12581", asOf: "2026" },
    ],
  },
  4: {
    whyItHelps: [
      { hi: "Office ke roz ke kaam (email, Excel, PPT, notes) AI se jaldi.", en: "Finish daily office work (email, Excel, slides, notes) faster with AI." },
      { hi: "Resume aur interview mein 'AI workflow playbook' ek strong point.", en: "Your AI workflow playbook is a strong point on a resume and in interviews." },
      { hi: "Business owners ke liye: kam team mein zyada kaam.", en: "For business owners: more output with a small team." },
    ],
    roles: ["Business Analyst", "Executive Assistant / Office Executive", "Sales aur Marketing Executive", "Operations Executive", "HR Executive"],
    ctcNote: { hi: "Yeh course kisi ek job ke liye nahi, har role mein productivity ke liye hai. Salary aapke main role pe depend karti hai.", en: "This course is not for one job title; it boosts productivity in any role. Pay depends on your main role." },
    companyTypes: ["SMEs aur startups", "IT services aur consulting", "BFSI (banks, insurance)", "Retail aur e-commerce", "Har industry ke offices"],
    cities: METRO,
    growth: [
      { hi: "AI-skilled log same role mein jaldi promote hote hain: zyada kaam, kam time.", en: "AI-skilled people grow faster in the same role: more output in less time." },
      { hi: "Aage: Prompt Engineering (#1) ya Data Analytics (#6) se specialise karo.", en: "Next: specialise with Prompt Engineering (#1) or Data Analytics (#6)." },
    ],
    sources: [],
  },
  6: {
    whyItHelps: [
      { hi: "Excel + Power BI har company mein chahiye: MIS, sales, HR, finance.", en: "Excel and Power BI are needed in every company: MIS, sales, HR, finance." },
      { hi: "Published dashboard link resume pe: recruiter turant dekh sakta hai.", en: "A published dashboard link on your resume lets recruiters see your work at once." },
      { hi: "Kisi bhi degree se Data Analyst career ka pehla step.", en: "First step to a Data Analyst career from any degree." },
    ],
    roles: ["Data Analyst / Associate Data Analyst", "MIS Executive", "Reporting Analyst", "Power BI Developer (2+ saal baad)", "Business Analyst"],
    ctc: [
      { title: "Data Analyst", fresher: "₹3 - 5 L", mid: "₹6 - 8 L", senior: "₹12.9 - 14.3 L (Senior DA)" },
      { title: "MIS Executive", fresher: "₹1.5 - 3 L", mid: "₹2.5 - 4.5 L", senior: "₹4 - 5 L" },
      { title: "Power BI Developer", fresher: "— (2 saal exp chahiye)", mid: "₹3.5 - 7.3 L", senior: "₹9 L+ (top ~₹21 L)" },
    ],
    ctcNote: { hi: "MIS se start karke SQL/Power BI seekho to Data Analyst band mein jaana sabse common raasta hai.", en: "Starting in MIS and adding SQL and Power BI is the most common route into the Data Analyst band." },
    companyTypes: ["IT services aur consulting", "Analytics firms", "BFSI", "E-commerce aur retail", "FMCG", "BPO / KPO"],
    exampleCompanies: ["TCS", "Infosys", "Accenture", "Cognizant", "Deloitte", "Amazon", "IBM", "PwC", "EXL", "Fractal Analytics", "Meesho", "Reckitt"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: MIS Executive / Associate Data Analyst.", en: "0-1 yr: MIS Executive or Associate Data Analyst." },
      { hi: "2-4 saal: Data Analyst, Power BI Developer (SQL zaroori).", en: "2-4 yrs: Data Analyst, Power BI Developer (SQL needed)." },
      { hi: "5+ saal: Senior Analyst, Analytics Manager; Python seekho to Data Scientist.", en: "5+ yrs: Senior Analyst, Analytics Manager; learn Python to move to Data Scientist." },
    ],
    sources: [
      { label: "AmbitionBox via Masai: DA fresher ~₹4-5 L, typical ₹6.5-7.2 L, Senior DA ₹12.9-14.3 L", url: "https://www.masaischool.com/resources/data-analyst-salary-in-india", asOf: "Nov 2026" },
      { label: "AmbitionBox: Power BI Developer ₹3.5-9.3 L (2-5 yrs), highest ~₹21 L", url: "https://ambitionbox.com/profile/power-bi-developer-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: MIS Executive ₹1.5-4.8 L (1-8 yrs)", url: "https://ambitionbox.com/profile/mis-executive-salary", asOf: "Dec 2024" },
    ],
  },
  42: {
    whyItHelps: [
      { hi: "Jo skill aati hai (writing, design, data, coding) usse ghar baithe income.", en: "Earn from home with a skill you already have (writing, design, data, coding)." },
      { hi: "Job ke saath side income, ya full-time freelance career.", en: "Side income with a job, or a full-time freelance career." },
      { hi: "International clients: portfolio aur reviews resume ko bhi strong banate hain.", en: "International clients: your portfolio and reviews also strengthen your resume." },
    ],
    roles: ["Freelance Writer / Content Creator", "Freelance Designer", "Freelance Data / Excel Expert", "Freelance Developer", "Virtual Assistant"],
    ctcNote: { hi: "Freelance mein salary nahi, project/hourly income hoti hai; shuru mein kam rate, reviews ke saath badhti hai. Koi fixed guarantee nahi.", en: "Freelancing pays per project or hour, not salary; rates start low and grow with reviews. No fixed guarantee." },
    companyTypes: ["US, UK, Europe, Australia ke small businesses", "Startups", "Agencies jo kaam outsource karti hain"],
    cities: ["Kahin se bhi (remote)"],
    growth: [
      { hi: "0-3 mahine: profile, pehle 3-5 chhote projects, reviews.", en: "0-3 months: profile, first 3-5 small projects, reviews." },
      { hi: "6-12 mahine: repeat clients, rate badhao, niche pakko.", en: "6-12 months: repeat clients, higher rates, a clear niche." },
      { hi: "1-2 saal: top-rated badge, agency ya team.", en: "1-2 yrs: top-rated badge, your own agency or team." },
    ],
    sources: [],
  },
  45: {
    whyItHelps: [
      { hi: "Recruiters LinkedIn pe search karke candidates dhundhte hain: profile optimized ho to zyada calls.", en: "Recruiters search LinkedIn for candidates: an optimized profile brings more calls." },
      { hi: "Posting aur networking se referral aur hidden jobs.", en: "Posting and networking open referrals and hidden jobs." },
      { hi: "Har field, har level pe kaam aata hai.", en: "Useful in every field and at every level." },
    ],
    roles: ["Har role ke jobseekers", "Freshers aur campus students", "Career switchers", "Freelancers aur consultants"],
    ctcNote: { hi: "Yeh course salary nahi badhata, interview calls aur better offers ke chances badhata hai.", en: "This course does not set your pay; it raises your chances of interview calls and better offers." },
    companyTypes: ["Har company jo LinkedIn pe hire karti hai: IT, BFSI, startups, MNCs"],
    cities: METRO,
    growth: [
      { hi: "Pehle 4 hafte: profile + posting plan, recruiter views badhte hain.", en: "First 4 weeks: profile and posting plan; recruiter views go up." },
      { hi: "3-6 mahine: network, referrals, interview calls.", en: "3-6 months: network, referrals, interview calls." },
    ],
    sources: [],
  },
  11: {
    whyItHelps: [
      { hi: "Cloud har company mein hai: AWS basics se IT mein entry-level cloud jobs ka raasta khulta hai.", en: "Cloud is in every company: AWS basics open entry-level cloud jobs in IT." },
      { hi: "AWS Cloud Practitioner exam ki taiyari: resume pe recognised certification.", en: "Prepares you for the AWS Cloud Practitioner exam, a recognised certification for your resume." },
      { hi: "S3 website + architecture diagram: interview mein dikhane layak project.", en: "An S3 website and architecture diagram you can show in interviews." },
    ],
    roles: ["Cloud Support Associate", "Associate Cloud Support Engineer", "IT Support / NOC Engineer (cloud)", "Cloud Operations Executive", "Aage: Cloud / DevOps Engineer"],
    ctc: [
      { title: "Cloud Support Associate", fresher: "~₹3 L (avg start)", mid: "₹3 - 6.6 L (jaise Accenture)", senior: "Top employers: ₹6 - 19 L (Amazon, 0-3 saal)" },
      { title: "Associate Cloud Support Engineer", fresher: "₹2.5 L+", mid: "₹2.5 - 9.8 L (0-4 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Cloud Practitioner entry level hai; Solutions Architect / SysOps cert aur Linux (#15) jodne se salary jaldi badhti hai.", en: "Cloud Practitioner is entry level; adding Solutions Architect or SysOps and Linux (#15) grows pay faster." },
    companyTypes: ["IT services aur consulting", "Cloud partners aur MSPs", "Product companies", "Data centres aur NOC teams"],
    exampleCompanies: ["Amazon", "Accenture", "Capgemini", "Cognizant", "IBM", "Wipro", "LTIMindtree", "DXC Technology"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: Cloud Support Associate, NOC / IT support (cloud).", en: "0-1 yr: Cloud Support Associate, NOC or IT support (cloud)." },
      { hi: "2-4 saal: Cloud Engineer, SysOps (Associate cert + Linux + scripting).", en: "2-4 yrs: Cloud Engineer, SysOps (Associate cert, Linux, scripting)." },
      { hi: "5+ saal: Senior Cloud / DevOps Engineer, Solutions Architect.", en: "5+ yrs: Senior Cloud or DevOps Engineer, Solutions Architect." },
    ],
    sources: [
      { label: "AmbitionBox: Cloud Support Associate avg start ~₹3 L; Accenture ₹3-6.6 L", url: "https://ambitionbox.com/profile/cloud-support-associate-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Amazon CSA ₹6-19 L (0-3 yrs)", url: "https://ambitionbox.com/salaries/amazon-salaries/cloud-support-associate", asOf: "2025" },
      { label: "AmbitionBox: Associate Cloud Support Engineer ₹2.5-9.8 L", url: "https://ambitionbox.com/profile/associate-cloud-support-engineer-salary", asOf: "2025" },
    ],
  },
  15: {
    whyItHelps: [
      { hi: "Duniya ke zyada tar servers Linux pe chalte hain: cloud, DevOps, security sab ka base.", en: "Most servers run Linux: it is the base for cloud, DevOps and security." },
      { hi: "Web server + backup script: practical proof jo interview mein kaam aata hai.", en: "A web server and backup script: practical proof for interviews." },
      { hi: "IT Support se System Admin role mein jaane ka seedha raasta.", en: "A direct route from IT support to a System Admin role." },
    ],
    roles: ["Jr. Linux System Administrator", "Linux System Administrator", "IT Support Engineer", "NOC Engineer", "Aage: DevOps / Cloud Engineer"],
    ctc: [
      { title: "Jr. Linux System Admin", fresher: "₹1.2 - 3.6 L", mid: "₹1.2 - 5.6 L (3 saal)", senior: "—" },
      { title: "Linux System Administrator", fresher: "—", mid: "₹2.2 - 8 L (1-6 saal)", senior: "top ~₹14 L" },
    ],
    ctcNote: { hi: "Sirf Linux se start low hota hai; AWS (#11), scripting aur DevOps tools jodne se growth tez.", en: "Linux alone starts low; adding AWS (#11), scripting and DevOps tools speeds up growth." },
    companyTypes: ["IT services aur hosting companies", "Data centres", "Product companies", "BPO / managed services"],
    exampleCompanies: ["Bosch", "SAP", "Justdial", "Global Payments"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: IT Support / Jr. Linux Admin (L1).", en: "0-1 yr: IT support or Jr. Linux Admin (L1)." },
      { hi: "2-4 saal: Linux System Admin (L2), automation scripts.", en: "2-4 yrs: Linux System Admin (L2), automation scripts." },
      { hi: "5+ saal: Senior Admin, DevOps / SRE (cloud + containers).", en: "5+ yrs: Senior Admin, DevOps or SRE (cloud and containers)." },
    ],
    sources: [
      { label: "AmbitionBox: Linux System Administrator ₹2.1-8 L (13.7k salaries), highest ~₹14 L", url: "https://ambitionbox.com/profile/linux-system-administrator-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Jr. Linux System Administrator fresher ₹1.2-3.6 L", url: "https://ambitionbox.com/profile/jr-dot-linux-system-administrator-salary", asOf: "2025" },
    ],
  },
  16: {
    whyItHelps: [
      { hi: "Har company ko security chahiye: SOC teams freshers ko bhi hire karti hain.", en: "Every company needs security: SOC teams hire freshers too." },
      { hi: "Security+ exam ki taiyari: global recognised certification.", en: "Prepares you for Security+, a globally recognised certification." },
      { hi: "SIEM logs se incident report: real SOC kaam jaisa portfolio.", en: "An incident report from SIEM logs: a portfolio piece like real SOC work." },
    ],
    roles: ["SOC Analyst L1", "Junior Security Analyst", "Information Security Analyst", "IT Security Support", "Aage: Security Engineer, Pen Tester"],
    ctc: [
      { title: "Junior SOC Analyst", fresher: "~₹4.9 L (median)", mid: "₹2.4 - 7.3 L (range)", senior: "—" },
      { title: "SOC Analyst", fresher: "₹3 L+", mid: "₹3 - 8.9 L", senior: "Security Engineer band" },
    ],
    ctcNote: { hi: "Security mein certifications aur hands-on lab bahut matter karte hain; consulting firms (PwC, Deloitte) mein pay zyada.", en: "In security, certifications and hands-on labs matter a lot; consulting firms (PwC, Deloitte) pay more." },
    companyTypes: ["Big 4 aur consulting", "IT services (managed SOC)", "BFSI", "Security product companies"],
    exampleCompanies: ["PwC", "Deloitte", "KPMG India", "Sify Technologies"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: SOC Analyst L1 (alerts monitor, tickets).", en: "0-1 yr: SOC Analyst L1 (monitoring alerts, tickets)." },
      { hi: "2-4 saal: SOC L2, Incident Responder, Security Analyst.", en: "2-4 yrs: SOC L2, Incident Responder, Security Analyst." },
      { hi: "5+ saal: Security Engineer, Threat Hunter, Security Consultant.", en: "5+ yrs: Security Engineer, Threat Hunter, Security Consultant." },
    ],
    sources: [
      { label: "AmbitionBox: SOC Analyst ₹3-8.9 L (9.1k salaries)", url: "https://ambitionbox.com/profile/soc-analyst-salary", asOf: "2025" },
      { label: "PayScale: Junior SOC Analyst median ₹4.86 L (₹2.4-7.3 L)", url: "https://www.payscale.com/research/IN/Job=Junior_SOC_Analyst/Salary", asOf: "2026" },
    ],
  },
  24: {
    whyItHelps: [
      { hi: "Bina coding ke websites banao: chhote businesses ko hamesha website chahiye.", en: "Build websites without coding: small businesses always need one." },
      { hi: "3 client-style websites = ready portfolio, freelancing turant shuru.", en: "Three client-style websites make a ready portfolio to start freelancing right away." },
      { hi: "Job ya side income: dono raaste khule.", en: "A job or side income: both routes are open." },
    ],
    roles: ["WordPress Developer", "Web Designer (no-code)", "WooCommerce / E-commerce Executive", "Freelance Website Builder"],
    ctc: [
      { title: "WordPress Developer", fresher: "₹1.8 - 3.7 L (₹15-31K/mahina)", mid: "~₹4 L (avg)", senior: "₹10 L+ (senior / specialised)" },
    ],
    ctcNote: { hi: "Freelancing mein per-project income: ₹ rate portfolio aur reviews ke saath badhta hai, koi guarantee nahi.", en: "Freelance income is per project: rates grow with your portfolio and reviews, with no guarantee." },
    companyTypes: ["Web agencies", "Digital marketing agencies", "Startups aur SMEs", "Freelance clients (India + abroad)"],
    cities: [...METRO, "Ahmedabad", "Kahin se bhi (remote)"],
    growth: [
      { hi: "0-1 saal: junior WordPress dev ya pehle freelance clients.", en: "0-1 yr: junior WordPress developer or first freelance clients." },
      { hi: "2-4 saal: custom themes, WooCommerce stores, retainers.", en: "2-4 yrs: custom themes, WooCommerce stores, retainers." },
      { hi: "5+ saal: senior dev (PHP/JS seekho) ya apni web agency.", en: "5+ yrs: senior developer (learn PHP or JS) or your own web agency." },
    ],
    sources: [
      { label: "Glassdoor: WordPress Developer base ₹15K-31K/mo, avg ₹22K/mo (795 salaries)", url: "https://www.glassdoor.co.in/Salaries/wordpress-developer-salary-SRCH_KO0,19.htm", asOf: "Jun 2026" },
      { label: "upGrad: avg ~₹4 L, senior/specialised ₹10 L+", url: "https://www.upgrad.com/blog/wordpress-developers-salary-in-india", asOf: "Jul 2025" },
    ],
  },
  26: {
    whyItHelps: [
      { hi: "Har business online customer dhundhta hai: digital marketing ki demand har industry mein.", en: "Every business looks for customers online: digital marketing is in demand in every industry." },
      { hi: "30-day marketing plan + execution report: interview aur clients dono ke liye proof.", en: "A 30-day marketing plan and execution report: proof for interviews and clients." },
      { hi: "Job, freelancing ya apna business grow karna: teeno ke kaam ka.", en: "Useful for a job, freelancing or growing your own business." },
    ],
    roles: ["Digital Marketing Executive", "SEO Executive / Analyst", "Social Media Executive / Manager", "Performance Marketing (Ads) Executive", "Freelance Digital Marketer"],
    ctc: [
      { title: "Digital Marketing Executive", fresher: "~₹1.2 L se start", mid: "₹3.3 - 3.7 L (typical)", senior: "DM Manager: ₹10.9 - 12.1 L" },
      { title: "SEO Executive", fresher: "—", mid: "₹2.6 - 2.9 L (typical)", senior: "Sr. SEO: ₹3.5 - 3.8 L+" },
      { title: "Social Media Manager", fresher: "—", mid: "₹5.6 - 6.2 L (1-8 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Agencies kam pay karti hain, internet companies zyada. Ads (Google/Meta) aur analytics skill se salary jaldi badhti hai.", en: "Agencies pay less, internet companies more. Ads (Google, Meta) and analytics skills raise pay faster." },
    companyTypes: ["Digital marketing agencies", "E-commerce aur D2C brands", "Internet companies", "EdTech", "SMEs"],
    exampleCompanies: ["Amazon", "Google Operations Center"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: Digital Marketing / SEO / Social Media Executive.", en: "0-1 yr: Digital Marketing, SEO or Social Media Executive." },
      { hi: "2-4 saal: Specialist (Performance, SEO, Social), Team Lead.", en: "2-4 yrs: Specialist (performance, SEO, social), Team Lead." },
      { hi: "5+ saal: Digital Marketing Manager, Growth Manager, apni agency.", en: "5+ yrs: Digital Marketing Manager, Growth Manager, your own agency." },
    ],
    sources: [
      { label: "AmbitionBox via Masai: DM Executive ₹3.3-3.7 L, SEO Exec ₹2.6-2.9 L, DM Manager ₹10.9-12.1 L, Social Media Manager ₹5.6-6.2 L", url: "https://www.masaischool.com/resources/digital-marketing-salary-in-india", asOf: "Dec 2026" },
      { label: "AmbitionBox: DM Executive avg start ~₹1.2 L", url: "https://ambitionbox.com/profile/digital-marketing-executive-salary", asOf: "2025" },
    ],
  },
  33: {
    whyItHelps: [
      { hi: "Har trading, retail aur CA firm mein Tally chahiye: commerce grads ke liye seedhi job skill.", en: "Every trading firm, retailer and CA office needs Tally: a direct job skill for commerce graduates." },
      { hi: "GST, payroll aur inventory practical: pehle din se kaam kar sakte ho.", en: "Practical GST, payroll and inventory: you can work from day one." },
      { hi: "QuickBooks se US bookkeeping / outsourcing jobs ka raasta.", en: "QuickBooks opens US bookkeeping and outsourcing jobs." },
    ],
    roles: ["Tally Operator / Data Entry (Accounts)", "Accounts Executive / Accountant", "GST Assistant (CA firm)", "US Bookkeeper (QuickBooks)", "Freelance Accountant"],
    ctc: [
      { title: "Tally Accountant", fresher: "₹1.5 - 2 L (job posts)", mid: "₹0.2 - 4.5 L (range, 0-8 saal)", senior: "Accounts Manager band" },
    ],
    ctcNote: { hi: "Sirf Tally se salary limited hoti hai; GST filing, Excel aur US bookkeeping (QuickBooks) jodne se zyada options.", en: "Tally alone limits pay; adding GST filing, Excel and US bookkeeping (QuickBooks) widens options." },
    companyTypes: ["Trading aur distribution firms", "CA / accounting firms", "Retail aur manufacturing", "Finance outsourcing (KPO) companies"],
    cities: [...METRO, "Jaipur", "Indore", "Har shehar (SMEs)"],
    growth: [
      { hi: "0-1 saal: Tally Operator, Junior Accountant.", en: "0-1 yr: Tally Operator, Junior Accountant." },
      { hi: "2-4 saal: Accountant, GST Executive, US bookkeeping.", en: "2-4 yrs: Accountant, GST Executive, US bookkeeping." },
      { hi: "5+ saal: Senior Accountant, Accounts Manager (CA Inter/CMA se aur aage).", en: "5+ yrs: Senior Accountant, Accounts Manager (further with CA Inter or CMA)." },
    ],
    sources: [
      { label: "AmbitionBox: Tally Accountant ₹0.2-4.5 L (2.6k salaries); Indore job post ₹1.5-2 L", url: "https://ambitionbox.com/profile/tally-accountant-salary", asOf: "Feb 2025" },
    ],
  },
  37: {
    whyItHelps: [
      { hi: "Har brand ko roz social posts, ads aur banners chahiye: designers ki lagatar demand.", en: "Every brand needs daily social posts, ads and banners: steady demand for designers." },
      { hi: "Brand identity kit: portfolio jo client aur recruiter dono ko dikhega.", en: "A brand identity kit: a portfolio both clients and recruiters can see." },
      { hi: "Job, freelancing ya content creation: teeno mein kaam aata hai.", en: "Useful in a job, freelancing or content creation." },
    ],
    roles: ["Graphic Designer", "Social Media Designer", "Creative / Visual Designer", "Freelance Designer", "Aage: UI/UX Designer"],
    ctc: [
      { title: "Graphic Designer", fresher: "~₹1.8 L (avg)", mid: "~₹2.9 L avg (₹1.4 - 6.5 L)", senior: "~₹3.3 L avg (5 saal), top ₹7 L+" },
    ],
    ctcNote: { hi: "Design mein portfolio salary decide karta hai; motion graphics ya UI/UX jodne se pay kaafi badhta hai.", en: "In design, your portfolio decides pay; adding motion graphics or UI/UX raises it a lot." },
    companyTypes: ["Advertising aur digital agencies", "E-commerce aur D2C brands", "Media aur publishing", "IT / GCC creative teams"],
    exampleCompanies: ["Accenture", "Cognizant", "Amazon", "PepsiCo GBS", "Sanofi"],
    cities: [...METRO, "Kahin se bhi (remote / freelance)"],
    growth: [
      { hi: "0-1 saal: Junior Graphic / Social Media Designer.", en: "0-1 yr: Junior Graphic or Social Media Designer." },
      { hi: "2-4 saal: Graphic Designer, Visual Designer, freelance retainers.", en: "2-4 yrs: Graphic Designer, Visual Designer, freelance retainers." },
      { hi: "5+ saal: Senior / Lead Designer, Art Director, UI/UX.", en: "5+ yrs: Senior or Lead Designer, Art Director, UI/UX." },
    ],
    sources: [
      { label: "AmbitionBox: Graphic Designer ₹1.1-7.2 L (67.5k salaries)", url: "https://ambitionbox.com/profile/graphic-designer-salary", asOf: "2025" },
      { label: "Naukri (AmbitionBox data): fresher avg ₹1.8 L, 3 yrs ₹2.9 L, 5 yrs ₹3.3 L", url: "https://www.naukri.com/blog/graphic-designer-salary-in-india/", asOf: "2025" },
    ],
  },
  51: {
    whyItHelps: [
      { hi: "Har software release se pehle testing: QA freshers ke liye IT ka sabse aasaan entry gate.", en: "Every software release needs testing: QA is one of the easiest entry gates into IT for freshers." },
      { hi: "50 test cases + automation scripts GitHub pe: recruiter turant dekh sakta hai.", en: "50 test cases and automation scripts on GitHub that recruiters can check at once." },
      { hi: "Manual se automation (Selenium / Playwright) pe jaane se salary tez badhti hai.", en: "Moving from manual to automation (Selenium, Playwright) grows pay faster." },
    ],
    roles: ["QA / Test Engineer (Manual)", "Automation Test Engineer", "API Tester", "QA Analyst", "Aage: SDET, QA Lead"],
    ctc: [
      { title: "QA / Test Automation Engineer", fresher: "~₹3.1 L (median)", mid: "~₹5.5 L (median, early career)", senior: "~₹18.8 L (10+ saal, avg)" },
    ],
    ctcNote: { hi: "Sirf manual testing pe pay kam rehta hai; automation, API aur coding (Java/Python) se range upar jaati hai.", en: "Manual-only testing pays less; automation, API testing and coding (Java, Python) push the range up." },
    companyTypes: ["IT services aur consulting", "Product companies aur SaaS", "BFSI aur fintech", "E-commerce", "Testing service companies"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: Manual QA / Test Engineer.", en: "0-1 yr: Manual QA or Test Engineer." },
      { hi: "2-4 saal: Automation Engineer, API testing, CI pipelines.", en: "2-4 yrs: Automation Engineer, API testing, CI pipelines." },
      { hi: "5+ saal: SDET, QA Lead, Test Architect.", en: "5+ yrs: SDET, QA Lead, Test Architect." },
    ],
    sources: [
      { label: "PayScale: QA/Test Automation Engineer entry-level median ₹3.08 L, early career ₹5.48 L", url: "https://www.payscale.com/research/IN/Job=Quality_Assurance_(QA)_%2F_Test_Automation_Engineer/Salary", asOf: "2026" },
      { label: "PayScale: experienced Test Automation avg ₹18.8 L", url: "https://www.payscale.com/research/IN/Job=Test_%2F_Quality_Assurance_(QA)_Engineer_(Computer_Software)/Salary/85be6ad8/Experienced-Test-Automation", asOf: "2026" },
    ],
  },
  54: {
    whyItHelps: [
      { hi: "Banks, NBFCs, fintech aur insurance mein operations ki sabse zyada fresher hiring hoti hai.", en: "Banks, NBFCs, fintech and insurers hire freshers in operations in large numbers." },
      { hi: "Kisi bhi degree se entry: KYC, loan aur claims ka practical kaam pehle din se.", en: "Entry from any degree: practical KYC, loan and claims work from day one." },
      { hi: "KYC + loan file case aur ops report: interview mein dikhane layak proof.", en: "A KYC and loan file case plus an ops report: proof to show in interviews." },
    ],
    roles: ["KYC Analyst / AML KYC Analyst", "Banking Operations Executive", "Loan Processing / Credit Ops Executive", "Insurance Claims / Policy Ops Executive", "Payments Operations Executive"],
    ctc: [
      { title: "KYC Analyst", fresher: "~₹2.2 L (avg start)", mid: "₹2.1 - 7 L (1-6 saal)", senior: "Senior KYC: ₹3.3 - 9 L" },
    ],
    ctcNote: { hi: "Global banks aur Big 4 (KPMG, PwC) ke KYC/AML roles zyada pay karte hain; CAMS jaisa AML cert growth mein madad karta hai.", en: "Global banks and the Big 4 (KPMG, PwC) pay more for KYC and AML roles; an AML certification such as CAMS helps growth." },
    companyTypes: ["Private aur global banks", "NBFCs aur fintech", "Insurance companies", "Big 4 aur consulting (KYC/AML teams)", "BFSI BPO / KPO"],
    exampleCompanies: ["Deutsche Bank", "HSBC", "Barclays", "JPMorgan Chase", "NatWest", "KPMG India", "PwC", "EY", "Capgemini", "Groww"],
    cities: [...METRO, "Kolkata", "Indore"],
    growth: [
      { hi: "0-1 saal: KYC Analyst, Banking / Loan Ops Executive.", en: "0-1 yr: KYC Analyst, Banking or Loan Ops Executive." },
      { hi: "2-4 saal: Senior KYC / AML Analyst, Process Expert, Team Lead.", en: "2-4 yrs: Senior KYC or AML Analyst, Process Expert, Team Lead." },
      { hi: "5+ saal: Ops Manager, Compliance / AML Investigations, Quality Lead.", en: "5+ yrs: Ops Manager, Compliance or AML Investigations, Quality Lead." },
    ],
    sources: [
      { label: "AmbitionBox: KYC Analyst ₹2.1-7 L (7.2k salaries)", url: "https://ambitionbox.com/profile/kyc-analyst-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: AML KYC Analyst avg start ~₹2.2 L", url: "https://ambitionbox.com/profile/aml-kyc-analyst-salary", asOf: "2025" },
      { label: "AmbitionBox: Senior KYC Analyst ₹3.3-9 L", url: "https://ambitionbox.com/profile/senior-kyc-analyst-salary", asOf: "Jan 2025" },
      { label: "PayScale: KYC Analyst median ₹4.68 L", url: "https://www.payscale.com/research/IN/Job=Know_Your_Customer_(KYC)_Analyst/Salary", asOf: "2026" },
    ],
  },
  55: {
    whyItHelps: [
      { hi: "Har company aur staffing agency recruiters hire karti hai: kisi bhi degree se entry.", en: "Every company and staffing agency hires recruiters: entry from any degree." },
      { hi: "Boolean search, Naukri / LinkedIn sourcing aur screening: pehle din se kaam aane wali skills.", en: "Boolean search, Naukri / LinkedIn sourcing and screening: skills you use from day one." },
      { hi: "25 profiles + submission tracker ka capstone: interview mein dikhane layak proof.", en: "A capstone of 25 profiles and a submission tracker: proof to show in interviews." },
    ],
    roles: ["HR Recruiter / IT Recruiter", "Talent Acquisition Executive", "Technical Recruiter", "US IT Recruiter", "Aage: Senior Recruiter, TA Lead"],
    ctc: [
      { title: "IT Recruiter", fresher: "₹1.1 - 3.6 L", mid: "₹2 - 5.2 L (3 saal)", senior: "Sr. Technical Recruiter: ₹3 - 9.2 L" },
      { title: "Talent Acquisition Executive", fresher: "₹1.7 L+", mid: "₹1.7 - 6 L (0-5 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Recruitment mein incentives bhi milte hain; technical / niche hiring aur in-house TA roles mein pay zyada hota hai.", en: "Recruiting often adds incentives; technical or niche hiring and in-house TA roles pay more." },
    companyTypes: ["Staffing aur recruitment agencies", "RPO companies", "IT services aur product companies (in-house TA)", "Startups", "US staffing firms (India offices)"],
    exampleCompanies: ["NTT Data", "Publicis Sapient", "Accenture", "Wipro", "Careernet", "PepsiCo GBS"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: Associate Recruiter / Sourcer.", en: "0-1 yr: Associate Recruiter or Sourcer." },
      { hi: "2-4 saal: Recruiter, Technical Recruiter, Senior Recruiter.", en: "2-4 yrs: Recruiter, Technical Recruiter, Senior Recruiter." },
      { hi: "5+ saal: TA Lead / Manager, HRBP, ya apni staffing agency.", en: "5+ yrs: TA Lead or Manager, HRBP, or your own staffing agency." },
    ],
    sources: [
      { label: "AmbitionBox: IT Recruiter fresher ₹1.1-3.6 L, 3 yrs ₹2-5.2 L (31.9k salaries); Sr. Technical Recruiter ₹3-9.2 L", url: "https://ambitionbox.com/profile/information-technology-recruiter-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Talent Acquisition Executive ₹1.7-6 L (14.5k salaries)", url: "https://ambitionbox.com/profile/talent-acquisition-executive-salary", asOf: "Mar 2025" },
    ],
  },
  56: {
    whyItHelps: [
      { hi: "Har company ko revenue chahiye: sales aur BD mein freshers ki sabse zyada hiring hoti hai, kisi bhi degree se.", en: "Every company needs revenue: sales and BD hire the most freshers, from any degree." },
      { hi: "Fixed salary ke upar incentives: achha performer jaldi zyada kamata hai.", en: "Incentives on top of fixed pay: good performers earn more, faster." },
      { hi: "100-lead list, outreach sequence aur mock call: interview mein dikhane layak proof.", en: "A 100-lead list, outreach sequence and mock call: proof to show in interviews." },
    ],
    roles: ["Business Development Executive (BDE)", "Inside Sales Executive", "Sales Development Representative (SDR)", "Customer Success / Account Executive", "Aage: Account Manager, Sales Manager"],
    ctc: [
      { title: "Inside Sales Executive", fresher: "₹1.5 - 6.5 L", mid: "₹1.8 - 7.2 L (0-7 saal)", senior: "—" },
      { title: "Business Development Executive", fresher: "₹1.7 L+", mid: "₹1.7 - 7 L (0-11 saal)", senior: "top ~₹26.5 L" },
    ],
    ctcNote: { hi: "Sales mein incentives / commission alag se milte hain; SaaS, software aur internet companies mein range upar hoti hai.", en: "Sales adds incentives or commission on top; SaaS, software and internet companies pay higher ranges." },
    companyTypes: ["SaaS aur software product companies", "EdTech aur fintech", "IT services", "Logistics aur B2B services", "Staffing aur consulting firms"],
    exampleCompanies: ["PhonePe", "Vyapar", "Codeyoung", "EY", "Teleperformance"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: SDR / Inside Sales / BDE: calls, emails, meetings book karna.", en: "0-1 yr: SDR, Inside Sales or BDE: calls, emails, booking meetings." },
      { hi: "2-4 saal: Account Executive, Senior BDE: deals close karna.", en: "2-4 yrs: Account Executive, Senior BDE: closing deals." },
      { hi: "5+ saal: Sales Manager, Key Account Manager, Head of Sales.", en: "5+ yrs: Sales Manager, Key Account Manager, Head of Sales." },
    ],
    sources: [
      { label: "AmbitionBox: Inside Sales Executive fresher ₹1.5-6.5 L; ₹1.8-7.2 L (0-7 yrs, 7.6k salaries)", url: "https://ambitionbox.com/profile/inside-sales-executive-salary", asOf: "2025" },
      { label: "AmbitionBox: Business Development Executive ₹1.7-7 L (85k salaries), highest ~₹26.5 L", url: "https://ambitionbox.com/profile/business-development-executive-salary", asOf: "Mar 2025" },
    ],
  },
  57: {
    whyItHelps: [
      { hi: "BPO / KPO aur customer support mein 12th pass aur graduates ki sabse zyada hiring: jaldi pehli job.", en: "BPO / KPO and customer support hire 12th-pass students and graduates in large numbers: a fast first job." },
      { hi: "Voice, chat, email aur ticketing skills: har company ke support team mein kaam aati hain.", en: "Voice, chat, email and ticketing skills are useful in every company's support team." },
      { hi: "Mock call + chat + email scorecard: voice test aur interview ki pakki taiyari.", en: "A mock call, chat and email scorecard: solid preparation for voice tests and interviews." },
    ],
    roles: ["Customer Support Executive", "Process Associate (Voice / Non-voice)", "Chat / Email Support Executive", "Technical Support Associate", "Aage: Team Leader, Quality Analyst, Trainer"],
    ctc: [
      { title: "Customer Support Executive", fresher: "₹1.1 - 3.9 L", mid: "₹1.2 - 4.5 L (0-5 saal)", senior: "top ~₹8.5 L" },
    ],
    ctcNote: { hi: "English communication, night shift / international process aur technical support mein pay zyada hota hai; Team Leader aur Quality roles se growth.", en: "Strong English, night shift or international processes and technical support pay more; growth comes through Team Leader and Quality roles." },
    companyTypes: ["BPO / KPO aur customer experience companies", "E-commerce, fintech aur telecom", "SaaS aur IT companies (support teams)", "Banks aur insurance (contact centres)"],
    exampleCompanies: ["Teleperformance", "Concentrix", "iEnergizer", "DHL Supply Chain"],
    cities: [...METRO, "Noida", "Jaipur", "Indore", "Kolkata"],
    growth: [
      { hi: "0-1 saal: Customer Support / Process Associate (voice, chat, email).", en: "0-1 yr: Customer Support or Process Associate (voice, chat, email)." },
      { hi: "2-4 saal: Senior Associate, SME, Quality Analyst, Trainer.", en: "2-4 yrs: Senior Associate, SME, Quality Analyst, Trainer." },
      { hi: "5+ saal: Team Leader, Operations Manager, CX / Workforce Management.", en: "5+ yrs: Team Leader, Operations Manager, CX or Workforce Management." },
    ],
    sources: [
      { label: "AmbitionBox: Customer Support Executive fresher ₹1.1-3.9 L; ₹1.2-4.5 L (0-5 yrs, 39k salaries); highest ~₹8.5 L", url: "https://ambitionbox.com/profile/customer-support-executive-salary", asOf: "Mar 2025" },
    ],
  },
  3: {
    whyItHelps: [
      { hi: "Har company repetitive kaam (leads, reports, data entry) automate karna chahti hai: ops, HR aur marketing mein seedha faayda.", en: "Every company wants to automate repetitive work (leads, reports, data entry): a direct advantage in ops, HR and marketing roles." },
      { hi: "Zapier, Make, n8n, webhooks aur AI steps: AI automation agencies aur startups mein demand wali skills.", en: "Zapier, Make, n8n, webhooks and AI steps are in-demand skills at AI automation agencies and startups." },
      { hi: "Lead-to-CRM demo video: interview aur freelance clients ko dikhane wala portfolio project.", en: "A lead-to-CRM demo video: a portfolio project to show in interviews and to freelance clients." },
    ],
    roles: ["Automation Specialist / Executive", "AI Automation Specialist (n8n / Make / Zapier)", "Operations / Sales Ops Executive", "Freelance automation builder", "Aage: Automation Engineer, Solutions Consultant"],
    ctc: [
      { title: "Automation Specialist (no-code / AI)", fresher: "₹2.4 - 3.6 L (job posts ₹20-30k / month)", mid: "₹5.4 - 12 L (1-3 saal, job post)", senior: "₹12 - 13.75 L (3+ saal Zapier expert, job post)" },
      { title: "Automation Specialist (overall, IT companies)", fresher: "—", mid: "₹4.8 L se (3 saal)", senior: "₹30 L tak (12 saal)" },
    ],
    ctcNote: { hi: "Fresher roles aksar contract / startup mein hote hain; n8n + APIs + AI steps aur ek strong portfolio se pay jaldi badhta hai. Freelance mein project ya ghante ke hisaab se kamaai hoti hai.", en: "Fresher roles are often contract or startup jobs; n8n + APIs + AI steps and a strong portfolio raise pay quickly. Freelancers earn per project or per hour." },
    companyTypes: ["AI / automation agencies", "SaaS aur D2C startups", "IT services aur consulting", "Kisi bhi company ki ops, sales ops aur HR teams"],
    exampleCompanies: ["Uplers (clients)", "Workato", "HubCredo", "Shivalik Design"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: Automation / Ops Executive, chhote workflows aur integrations.", en: "0-1 yr: Automation or Ops Executive, small workflows and integrations." },
      { hi: "1-3 saal: AI Automation Specialist: APIs, n8n, AI agents, client projects.", en: "1-3 yrs: AI Automation Specialist: APIs, n8n, AI agents, client projects." },
      { hi: "3+ saal: Automation Engineer, Solutions Consultant, apni automation agency.", en: "3+ yrs: Automation Engineer, Solutions Consultant, or your own automation agency." },
    ],
    sources: [
      { label: "HubCredo (foundit): Clay & n8n Expert, fresher, ₹20,000-30,000 / month", url: "https://www.foundit.in/job/clay-n8n-expert-hubcredo-india-39220470", asOf: "2026" },
      { label: "MidChains (Hub71 jobs): AI Automation Specialist, Chandigarh, ₹20k-30k / month", url: "https://jobs.hub71.com/companies/midchains-2/jobs/82239737-ai-automation-specialist", asOf: "Jun 2026" },
      { label: "Cutshort: AI Automation Specialist (n8n, Zapier, Make), 1-3 yrs, ₹5.4-12 L", url: "https://cutshort.io/job/AI-Automation-Specialist-Faridabad-Shivalik-Design-Pvt-Ltd-8d8eWWLp", asOf: "Oct 2026" },
      { label: "foundit: Automation Specialist (Zapier Expert), 3+ yrs, ₹12-13.75 L", url: "https://foundit.in/job/automation-specialist-zapier-expert-uplers-india-32606140", asOf: "Nov 2024" },
      { label: "AmbitionBox: Automation Specialist ₹4.8-30 L (3-12 yrs, 680 salaries; includes IT / test automation roles)", url: "https://ambitionbox.com/profile/automation-specialist-salary", asOf: "Mar 2025" },
    ],
  },
  8: {
    whyItHelps: [
      { hi: "SQL data analyst, BI analyst aur MIS jobs ka pehla filter hai: lagbhag har JD mein maanga jaata hai.", en: "SQL is the first filter for data analyst, BI analyst and MIS jobs: almost every JD asks for it." },
      { hi: "Joins, GROUP BY, CTE aur window functions: SQL interview ke sabse common topics.", en: "Joins, GROUP BY, CTEs and window functions are the most common SQL interview topics." },
      { hi: "20 business sawaal wala GitHub project: interview mein dikhane layak proof.", en: "A GitHub project answering 20 business questions: proof you can show in interviews." },
    ],
    roles: ["SQL / Data Analyst", "BI Analyst", "MIS Executive / Analyst", "Reporting Analyst", "Aage: Senior BI Analyst, Analytics Engineer"],
    ctc: [
      { title: "BI Analyst", fresher: "₹1.8 - 7.2 L (entry-level base, median ~₹3.9 L)", mid: "₹3 - 16 L (1-9 saal)", senior: "top ~₹40 L (Business Intelligence Analyst)" },
      { title: "SQL Developer", fresher: "~₹2 L se shuru", mid: "—", senior: "top ~₹12.4 L" },
    ],
    ctcNote: { hi: "SQL ke saath Excel, Power BI / Tableau aur business samajh ho to pay zyada; analytics firms, GCCs aur product companies better pay karti hain.", en: "SQL plus Excel, Power BI / Tableau and business understanding pays more; analytics firms, GCCs and product companies pay better." },
    companyTypes: ["Analytics aur consulting firms", "E-commerce, fintech aur SaaS", "IT services aur GCCs", "Banks, insurance aur retail (MIS teams)"],
    exampleCompanies: ["Fractal Analytics", "Tiger Analytics", "TCS", "Oracle"],
    cities: [...METRO, "Kolkata", "Ahmedabad"],
    growth: [
      { hi: "0-2 saal: MIS / Reporting / Junior Data Analyst.", en: "0-2 yrs: MIS, Reporting or Junior Data Analyst." },
      { hi: "2-5 saal: BI Analyst, Senior Data Analyst (dashboards, KPIs, stakeholders).", en: "2-5 yrs: BI Analyst, Senior Data Analyst (dashboards, KPIs, stakeholders)." },
      { hi: "5+ saal: Analytics Lead, Analytics Engineer, BI Manager.", en: "5+ yrs: Analytics Lead, Analytics Engineer, BI Manager." },
    ],
    sources: [
      { label: "AmbitionBox: BI Analyst ₹3-16 L (1-9 yrs, 1.4k salaries)", url: "https://ambitionbox.com/profile/bi-analyst-salary", asOf: "Mar 2025" },
      { label: "PayScale: Entry-level BI Analyst base ₹1.8-7.2 L, median ~₹3.9 L", url: "https://www.payscale.com/research/IN/Job=Business_Intelligence_(BI)_Analyst/Salary/41aed6cc/Entry-Level-Business-Intelligence", asOf: "2026" },
      { label: "PayScale: Early-career BI Analyst median ~₹6.2 L (₹3.3 L-1 M)", url: "https://www.payscale.com/research/IN/Job=Business_Intelligence_(BI)_Analyst/Salary/12ca4b61/Early-Career", asOf: "2026" },
      { label: "AmbitionBox: Business Intelligence Analyst highest ~₹40 L", url: "https://ambitionbox.com/profile/business-intelligence-analyst-salary", asOf: "Jan 2025" },
      { label: "AmbitionBox: SQL Developer starting ~₹2 L; highest ~₹12.4 L", url: "https://ambitionbox.com/profile/sql-developer-salary", asOf: "2025" },
    ],
  },
  52: {
    whyItHelps: [
      { hi: "Campus placement aur product companies ke coding rounds mein DSA hi pehla filter hai.", en: "DSA is the first filter in campus placements and product-company coding rounds." },
      { hi: "Python + 11 patterns: naya sawaal bhi pehchaan sakte ho, ratta nahi.", en: "Python + 11 patterns: you can recognise new questions instead of memorising." },
      { hi: "100 solved problems + 2 projects GitHub pe: recruiter ko dikhane layak proof.", en: "100 solved problems + 2 projects on GitHub: proof you can show recruiters." },
    ],
    roles: ["Junior Python Developer", "Software Engineer Trainee / Graduate Engineer", "Backend Developer (junior)", "QA Automation (Python) Trainee", "Aage: Software Developer, Senior Developer"],
    ctc: [
      { title: "Junior Python Developer", fresher: "₹1 - 5.6 L (0-2 saal)", mid: "₹2.5 - 4.45 L (typical), avg ~₹3.24 L", senior: "top 10% ~₹10.2 L" },
      { title: "Software Developer (aage ka raasta)", fresher: "₹3 - 7 L (Junior SDE)", mid: "₹5 - 11 L", senior: "₹7 - 15 L (Senior)" },
    ],
    ctcNote: { hi: "Service companies mein fresher pay kam se shuru hota hai; DSA strong ho to product companies aur startups kaafi zyada dete hain. Projects aur internships se farak padta hai.", en: "Fresher pay starts lower at service companies; with strong DSA, product companies and startups pay much more. Projects and internships make a difference." },
    companyTypes: ["IT services companies (campus hiring)", "Product companies aur startups", "GCCs (global capability centres)", "Fintech, e-commerce, SaaS"],
    exampleCompanies: ["TCS", "Infosys", "Wipro", "Zoho"],
    cities: [...METRO, "Kolkata", "Coimbatore", "Remote"],
    growth: [
      { hi: "0-2 saal: Junior Developer / Graduate Engineer Trainee.", en: "0-2 yrs: Junior Developer or Graduate Engineer Trainee." },
      { hi: "2-5 saal: Software Developer / Backend Engineer.", en: "2-5 yrs: Software Developer or Backend Engineer." },
      { hi: "5+ saal: Senior Developer, Tech Lead.", en: "5+ yrs: Senior Developer, Tech Lead." },
    ],
    sources: [
      { label: "AmbitionBox: Jr Python Developer ₹1-5.6 L (0-2 yrs, 925 salaries)", url: "https://ambitionbox.com/profile/jr-python-developer-salary", asOf: "Feb 2025" },
      { label: "Glassdoor: Junior Python Developer avg ~₹3.24 L; typical ₹2.5-4.45 L; 90th percentile ~₹10.2 L; trajectory Junior SDE ₹3-7 L, SDE ₹5-11 L, Senior ₹7-15 L", url: "https://www.glassdoor.co.in/Salaries/junior-python-developer-salary-SRCH_KO0,23_IP2.htm", asOf: "Jul 2026" },
    ],
  },
  7: {
    whyItHelps: [
      { hi: "Python + Pandas data analyst aur data science jobs ki sabse common maang hai.", en: "Python + Pandas is the most common requirement for data analyst and data science jobs." },
      { hi: "EDA, statistics aur scikit-learn: data se insight aur prediction, dono.", en: "EDA, statistics and scikit-learn: both insights and predictions from data." },
      { hi: "End-to-end prediction project GitHub pe: interview mein sabse strong proof.", en: "An end-to-end prediction project on GitHub: the strongest proof in interviews." },
    ],
    roles: ["Data Analyst (Python)", "Junior Data Scientist / Associate Data Scientist", "Data Science Intern / Trainee", "Business / Product Analyst", "Aage: Data Scientist, ML Engineer"],
    ctc: [
      { title: "Junior Data Scientist", fresher: "₹3.7 - 8.5 L (entry-level, median ~₹4.8 L)", mid: "avg ~₹6.1 L", senior: "top ~₹17 L (Jr. Data Scientist)" },
    ],
    ctcNote: { hi: "Fresher range bahut wide hai: service companies kam, product / analytics firms aur GCCs zyada dete hain. SQL + statistics + ek strong project se farak padta hai.", en: "The fresher range is very wide: service companies pay less, product / analytics firms and GCCs pay more. SQL + statistics + one strong project make the difference." },
    companyTypes: ["Analytics aur consulting firms", "Product companies, fintech, e-commerce", "IT services aur GCCs", "Banks aur insurance (risk, analytics teams)"],
    exampleCompanies: ["Fractal Analytics", "Tiger Analytics", "Infosys", "Accenture"],
    cities: [...METRO, "Kolkata", "Remote"],
    growth: [
      { hi: "0-2 saal: Data Analyst / Junior Data Scientist.", en: "0-2 yrs: Data Analyst or Junior Data Scientist." },
      { hi: "2-5 saal: Data Scientist (models, experiments, stakeholders).", en: "2-5 yrs: Data Scientist (models, experiments, stakeholders)." },
      { hi: "5+ saal: Senior / Lead Data Scientist, ML Engineer.", en: "5+ yrs: Senior or Lead Data Scientist, ML Engineer." },
    ],
    sources: [
      { label: "PayScale: Entry-level Junior Data Scientist base median ~₹4.8 L (25-75%: ₹3.7-8.5 L)", url: "https://www.payscale.com/research/IN/Job=Junior_Data_Scientist/Salary/8ef5ecb9/Entry-Level", asOf: "2026" },
      { label: "PayScale: Junior Data Scientist average ~₹6.1 L", url: "https://www.payscale.com/research/IN/Job=Junior_Data_Scientist/Salary", asOf: "2026" },
      { label: "AmbitionBox: Jr. Data Scientist fresher ₹1.2-17 L (wide); highest ~₹17.2 L", url: "https://ambitionbox.com/profile/jr-dot-data-scientist-salary", asOf: "2025" },
    ],
  },
  9: {
    whyItHelps: [
      { hi: "Power BI / Tableau / Looker Studio: BI aur MIS jobs mein sabse zyada maangi jaane wali tools.", en: "Power BI / Tableau / Looker Studio are the most requested tools in BI and MIS jobs." },
      { hi: "Sahi chart, KPI design aur storytelling: data ko decision tak le jaana.", en: "The right chart, KPI design and storytelling: taking data all the way to a decision." },
      { hi: "Executive dashboard + 5-slide deck: interview mein screen share karne layak portfolio.", en: "An executive dashboard + a 5-slide deck: a portfolio you can screen-share in interviews." },
    ],
    roles: ["Power BI / Tableau Developer", "Dashboard / Reporting Analyst", "BI Analyst", "MIS Analyst", "Aage: Senior BI Developer, BI Lead"],
    ctc: [
      { title: "Power BI Developer", fresher: "~₹3.5 L se shuru", mid: "₹3.5 - 9.3 L (2-5 saal)", senior: "top ~₹18.8 L" },
      { title: "Power BI & Tableau Developer", fresher: "—", mid: "₹3.8 - 24 L (1-8 saal)", senior: "early-career median ~₹6.2 L (PayScale, Power BI skills)" },
    ],
    ctcNote: { hi: "SQL + Power BI (DAX) + business samajh ho to pay zyada; PL-300 certification aur public portfolio se interview calls badhte hain.", en: "SQL + Power BI (DAX) + business understanding pays more; the PL-300 certification and a public portfolio bring more interview calls." },
    companyTypes: ["IT services aur consulting (BI practice)", "Analytics firms", "GCCs aur MNCs", "Retail, BFSI, healthcare (MIS / reporting teams)"],
    exampleCompanies: ["EY GDS", "Infosys", "Cognizant", "Celebal Technologies"],
    cities: [...METRO, "Noida", "Jaipur"],
    growth: [
      { hi: "0-2 saal: MIS / Reporting Analyst, Junior Power BI Developer.", en: "0-2 yrs: MIS or Reporting Analyst, Junior Power BI Developer." },
      { hi: "2-5 saal: BI Developer / BI Analyst (data model, DAX, stakeholders).", en: "2-5 yrs: BI Developer or BI Analyst (data models, DAX, stakeholders)." },
      { hi: "5+ saal: Senior BI Developer, BI Lead, Analytics Manager.", en: "5+ yrs: Senior BI Developer, BI Lead, Analytics Manager." },
    ],
    sources: [
      { label: "AmbitionBox: Power BI Developer ₹3.5-9.3 L (2-5 yrs, 25k salaries); starting ~₹3.5 L; highest ~₹18.8 L", url: "https://ambitionbox.com/profile/power-bi-developer-salary", asOf: "Feb 2025" },
      { label: "AmbitionBox: Power BI and Tableau Developer ₹3.8-24 L (1-8 yrs)", url: "https://ambitionbox.com/profile/power-bi-and-tableau-developer-salary", asOf: "2025" },
      { label: "PayScale: Early-career BI Developer (Power BI skills) median ~₹6.2 L", url: "https://www.payscale.com/research/IN/Job=Business_Intelligence_(BI)_Developer/Salary/30d32add/Early-Career-Microsoft-Power-BI", asOf: "2026" },
    ],
  },
  10: {
    whyItHelps: [
      { hi: "Problem framing, KPIs aur recommendations: Business Analyst aur strategy roles ka core kaam.", en: "Problem framing, KPIs and recommendations: the core work of Business Analyst and strategy roles." },
      { hi: "A/B testing, forecasting aur case solving: interview aur asli kaam dono mein kaam aata hai.", en: "A/B testing, forecasting and case solving help in both interviews and real work." },
      { hi: "Business case + management deck: MBA placements aur BA interviews ke liye portfolio.", en: "A business case + management deck: a portfolio for MBA placements and BA interviews." },
    ],
    roles: ["Business Analyst / Associate Business Analyst", "Strategy / Business Operations Analyst", "Product Analyst", "Growth / Revenue Analyst", "Aage: Senior BA, Strategy Manager, Product Manager"],
    ctc: [
      { title: "Business Analyst", fresher: "₹4.2 - 4.7 L (Junior BA, 0-4 saal)", mid: "₹9.6 - 10.6 L (BA, 1-9 saal)", senior: "₹15.4 - 17.1 L (Senior BA)" },
    ],
    ctcNote: { hi: "Associate BA ka typical band ~₹7.1-7.9 L. MBA, SQL / Excel aur case-solving skills se GCCs, consulting aur product companies zyada dete hain.", en: "The typical Associate BA band is ~₹7.1-7.9 L. With an MBA, SQL / Excel and case-solving skills, GCCs, consulting and product companies pay more." },
    companyTypes: ["Consulting aur analytics firms", "Product companies, startups", "GCCs aur IT services", "BFSI, retail, FMCG"],
    exampleCompanies: ["Deloitte", "EY GDS", "Fractal Analytics", "Accenture"],
    cities: [...METRO, "Kolkata"],
    growth: [
      { hi: "0-2 saal: Associate / Junior Business Analyst.", en: "0-2 yrs: Associate or Junior Business Analyst." },
      { hi: "2-5 saal: Business Analyst, Strategy / Product Analyst.", en: "2-5 yrs: Business Analyst, Strategy or Product Analyst." },
      { hi: "5+ saal: Senior BA, Strategy Manager, Product Manager.", en: "5+ yrs: Senior BA, Strategy Manager, Product Manager." },
    ],
    sources: [
      { label: "Masai School (AmbitionBox data, Nov 2026): Junior BA ₹4.2-4.7 L; Associate BA ₹7.1-7.9 L; BA ₹9.6-10.6 L (1-9 yrs, ~1.5 lakh salaries); Senior BA ₹15.4-17.1 L", url: "https://www.masaischool.com/resources/business-analyst-salary-in-india", asOf: "Dec 2026" },
    ],
  },
  14: {
    whyItHelps: [
      { hi: "Docker, Kubernetes aur CI/CD: cloud aur DevOps jobs ki sabse common maang.", en: "Docker, Kubernetes and CI/CD are the most common requirements in cloud and DevOps jobs." },
      { hi: "Git, Linux, Terraform aur monitoring: ek DevOps engineer ka poora toolkit.", en: "Git, Linux, Terraform and monitoring: a DevOps engineer's complete toolkit." },
      { hi: "Code → Docker → K8s pipeline GitHub pe: interview mein architecture ke saath dikhane layak.", en: "A code → Docker → K8s pipeline on GitHub: something to walk through, architecture and all, in interviews." },
    ],
    roles: ["Junior DevOps Engineer", "Cloud / Platform Engineer (junior)", "Build & Release Engineer", "Junior SRE", "Aage: DevOps Engineer, SRE, Platform Lead"],
    ctc: [
      { title: "DevOps Engineer", fresher: "₹1 - 7 L (Junior DevOps, fresher)", mid: "₹5.8 - 6.4 L (1-3 saal); ₹8.8 - 9.7 L (2-6 saal)", senior: "₹19.4 - 21.4 L (Senior, 4-10 saal)" },
    ],
    ctcNote: { hi: "Kubernetes, ek cloud (AWS / Azure) aur certification (CKA / AWS / AZ-104) se pay jaldi badhta hai; product companies aur GCCs zyada dete hain.", en: "Kubernetes, one cloud (AWS / Azure) and a certification (CKA / AWS / AZ-104) raise pay quickly; product companies and GCCs pay more." },
    companyTypes: ["IT services aur cloud consulting", "Product companies, SaaS, fintech", "GCCs aur MNCs", "Telecom aur e-commerce"],
    exampleCompanies: ["Ericsson", "Accenture", "Argusoft", "Devtron"],
    cities: [...METRO, "Noida", "Remote"],
    growth: [
      { hi: "0-2 saal: Junior DevOps / Build & Release / Cloud Support.", en: "0-2 yrs: Junior DevOps, Build & Release or Cloud Support." },
      { hi: "2-5 saal: DevOps Engineer / SRE (pipelines, K8s, IaC).", en: "2-5 yrs: DevOps Engineer or SRE (pipelines, K8s, IaC)." },
      { hi: "5+ saal: Senior DevOps, Platform / SRE Lead, Cloud Architect.", en: "5+ yrs: Senior DevOps, Platform or SRE Lead, Cloud Architect." },
    ],
    sources: [
      { label: "Masai School (AmbitionBox data, Dec 2026): DevOps Engineer ₹8.8-9.7 L (2-6 yrs, ~1.3 lakh salaries); 1-3 yrs ₹5.8-6.4 L; Senior DevOps ₹19.4-21.4 L (4-10 yrs)", url: "https://www.masaischool.com/resources/devops-engineer-salary-in-india", asOf: "Dec 2026" },
      { label: "AmbitionBox: Junior DevOps Engineer fresher ₹1-7 L", url: "https://ambitionbox.com/profile/junior-devops-engineer-salary", asOf: "2025" },
    ],
  },
  21: {
    whyItHelps: [
      { hi: "HTML se deploy tak: frontend, backend aur database, teeno ek course mein.", en: "From HTML to deploy: frontend, backend and database, all in one course." },
      { hi: "React + Node + MongoDB / SQL: India ki developer jobs mein sabse common stack.", en: "React + Node + MongoDB / SQL: the most common stack in Indian developer jobs." },
      { hi: "Live job portal (login ke saath): resume pe link aur interview mein demo.", en: "A live job portal (with login): a link on your resume and a demo in interviews." },
    ],
    roles: ["Full-Stack Developer (MERN / PERN)", "Frontend Developer (React)", "Backend Developer (Node.js)", "Software Engineer Trainee", "Aage: Senior Full-Stack Developer, Tech Lead"],
    ctc: [
      { title: "Full-Stack Developer", fresher: "₹4.2 - 4.6 L (0-1 saal)", mid: "₹9.1 - 10.1 L (0-7 saal band)", senior: "₹19.4 - 21.5 L (Senior, 6-9 saal)" },
    ],
    ctcNote: { hi: "Headline band mein 3-6 saal wale zyada gine jaate hain; fresher ke liye ₹4.2-4.6 L dekho. Live projects, DSA basics aur ek strong stack se product companies zyada dete hain.", en: "The headline band leans on 3-6 year profiles; freshers should read ₹4.2-4.6 L. Live projects, DSA basics and one strong stack get higher offers from product companies." },
    companyTypes: ["Product startups aur SaaS", "IT services aur digital agencies", "E-commerce, fintech, edtech", "Freelance / remote clients"],
    exampleCompanies: ["TCS", "Zoho", "Freshworks", "Infosys"],
    cities: [...METRO, "Indore", "Jaipur", "Remote"],
    growth: [
      { hi: "0-2 saal: Junior Full-Stack / Frontend / Backend Developer.", en: "0-2 yrs: Junior Full-Stack, Frontend or Backend Developer." },
      { hi: "2-5 saal: Full-Stack Developer / SDE-2 (features end-to-end).", en: "2-5 yrs: Full-Stack Developer or SDE-2 (features end to end)." },
      { hi: "5+ saal: Senior Developer, Tech Lead, Architect.", en: "5+ yrs: Senior Developer, Tech Lead, Architect." },
    ],
    sources: [
      { label: "Masai School (AmbitionBox data, Dec 2026): Full Stack Developer ₹9.1-10.1 L (0-7 yrs, 54.8k salaries); freshers 0-1 yr ₹4.2-4.6 L; Senior (6-9 yrs) ₹19.4-21.5 L", url: "https://www.masaischool.com/resources/full-stack-developer-salary-in-india", asOf: "Dec 2026" },
      { label: "Glassdoor: Full Stack Developer average ~₹6.4 L; 90th percentile ~₹17.2 L", url: "https://www.glassdoor.co.in/Salaries/full-stack-developer-salary-SRCH_KO0,20_P4.htm", asOf: "Jul 2026" },
    ],
  },
  25: {
    whyItHelps: [
      { hi: "Design thinking, research aur testing: UX jobs ki asli maang, sirf sundar screens nahi.", en: "Design thinking, research and testing: what UX jobs really ask for, not just pretty screens." },
      { hi: "Figma (auto layout, components, prototypes): industry ka standard design tool.", en: "Figma (auto layout, components, prototypes): the industry's standard design tool." },
      { hi: "2 case studies + Behance portfolio: hiring managers ko soch dikhane ka tareeka.", en: "2 case studies + a Behance portfolio: the way to show hiring managers your thinking." },
    ],
    roles: ["UI/UX Designer (junior)", "UX Designer", "UI / Visual Designer", "Junior Product Designer", "Aage: Senior UX / Product Designer, Design Lead"],
    ctc: [
      { title: "UX Designer", fresher: "₹5 - 5.8 L (Junior UX, 0-3 saal)", mid: "₹12.5 - 13.9 L (UX Designer, 1-10 saal)", senior: "₹14.3 - 15.8 L (Product Designer, 1-8 saal)" },
      { title: "UI Designer", fresher: "₹1 - 4.7 L (Junior UI UX, fresher)", mid: "₹6 - 6.6 L (1-9 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Strong case studies wala portfolio sabse bada factor hai. Product companies aur GCCs zyada dete hain; agency / service roles mein shuruaat kam se ho sakti hai.", en: "A portfolio with strong case studies is the biggest factor. Product companies and GCCs pay more; agency / service roles can start lower." },
    companyTypes: ["Product startups aur SaaS", "Design aur digital agencies", "IT services aur GCCs (UX teams)", "Fintech, e-commerce, edtech"],
    exampleCompanies: ["Deloitte", "Ericsson", "Zoho", "Freshworks"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Junior UI/UX / Visual Designer.", en: "0-2 yrs: Junior UI/UX or Visual Designer." },
      { hi: "2-5 saal: UX / Product Designer (research se launch tak).", en: "2-5 yrs: UX or Product Designer (research through launch)." },
      { hi: "5+ saal: Senior / Lead Product Designer, Design Manager.", en: "5+ yrs: Senior or Lead Product Designer, Design Manager." },
    ],
    sources: [
      { label: "Masai School (AmbitionBox data, Nov 2026): Junior UX Designer ₹5-5.8 L (0-3 yrs); UI Designer ₹6-6.6 L (1-9 yrs); UX Designer ₹12.5-13.9 L (1-10 yrs); Product Designer ₹14.3-15.8 L (1-8 yrs)", url: "https://www.masaischool.com/resources/ui-ux-designer-salary-in-india", asOf: "Dec 2026" },
      { label: "AmbitionBox: Junior UI UX Designer fresher ₹1-4.7 L", url: "https://www.ambitionbox.com/profile/junior-ui-ux-designer-salary", asOf: "Jul 2025" },
    ],
  },
  27: {
    whyItHelps: [
      { hi: "Keyword research, on-page aur technical SEO: har digital marketing job ki neev.", en: "Keyword research, on-page and technical SEO: the foundation of every digital marketing job." },
      { hi: "Content strategy, link building, local aur AI search: 2026 ki SEO jobs ki asli maang.", en: "Content strategy, link building, local and AI search: what 2026 SEO jobs really ask for." },
      { hi: "Website audit + 3-month plan: interview aur freelance clients dono ke liye portfolio.", en: "A website audit + 3-month plan: a portfolio for both interviews and freelance clients." },
    ],
    roles: ["SEO Executive", "SEO Analyst / Specialist", "Content SEO Executive", "Freelance SEO consultant", "Aage: SEO Manager, Growth / Digital Marketing Manager"],
    ctc: [
      { title: "SEO Executive", fresher: "₹0.7 - 3.6 L (fresher)", mid: "₹1 - 4.2 L (0-4 saal)", senior: "Senior Executive ₹2.1 - 7.5 L (2-11 saal)" },
      { title: "SEO Manager", fresher: "—", mid: "₹3 L se shuru (3+ saal)", senior: "₹3 - 16.5 L (3-12 saal), top ₹22 L tak" },
    ],
    ctcNote: { hi: "Agency roles mein shuruaat kam hoti hai; product companies, e-commerce aur SaaS zyada dete hain. Results wala portfolio aur freelance clients se side income bhi badhti hai.", en: "Agency roles start lower; product companies, e-commerce and SaaS pay more. A portfolio with results, and freelance clients, also add income." },
    companyTypes: ["Digital marketing aur SEO agencies", "E-commerce aur D2C brands", "SaaS aur product companies", "Media, edtech aur publishers"],
    exampleCompanies: ["Info Edge", "Simplilearn", "Neil Patel Digital India", "ProProfs"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: SEO Executive / Analyst (audits, on-page, reporting).", en: "0-2 yrs: SEO Executive or Analyst (audits, on-page, reporting)." },
      { hi: "2-5 saal: SEO Specialist / Senior Executive (strategy, content, links).", en: "2-5 yrs: SEO Specialist or Senior Executive (strategy, content, links)." },
      { hi: "5+ saal: SEO Manager, Head of SEO / Growth.", en: "5+ yrs: SEO Manager, Head of SEO or Growth." },
    ],
    sources: [
      { label: "AmbitionBox: SEO Executive ₹1-4.2 L (0-4 yrs, 17k salaries); fresher ₹0.7-3.6 L; Senior Executive ₹2.1-7.5 L (2-11 yrs)", url: "https://www.ambitionbox.com/profile/seo-executive-salary", asOf: "Dec 2024" },
      { label: "AmbitionBox: SEO Manager ₹3-16.5 L (3-12 yrs, 3.2k salaries), highest ₹22 L", url: "https://www.ambitionbox.com/profile/seo-manager-salary", asOf: "Mar 2025" },
    ],
  },
  28: {
    whyItHelps: [
      { hi: "Meta aur Google Ads dono: India mein performance marketing jobs ke do sabse zyada maange jaane wale platforms.", en: "Both Meta and Google Ads: the two most in-demand platforms for performance marketing jobs in India." },
      { hi: "Tracking (pixel, CAPI, GA4) aur ROAS / CPA ki samajh: yahi junior ko senior se alag karti hai.", en: "Tracking (pixel, CAPI, GA4) and a grip on ROAS / CPA: what separates juniors from seniors." },
      { hi: "Live / sandbox campaign + client report: interview aur freelance clients ke liye proof.", en: "A live / sandbox campaign + client report: proof for interviews and freelance clients." },
    ],
    roles: ["Performance Marketing Executive", "PPC / Paid Media Executive", "Meta Ads Specialist", "Google Ads Specialist", "Aage: Performance Marketing Manager, Growth Manager"],
    ctc: [
      { title: "Performance Marketing Executive", fresher: "₹2.2 L se shuru", mid: "₹2.2 - 6.6 L (0-8 saal)", senior: "—" },
      { title: "Performance Marketer", fresher: "—", mid: "₹2.8 - 10 L (marketing / advertising)", senior: "₹3 - 18 L (internet companies)" },
    ],
    ctcNote: { hi: "Agency roles kam se shuru hote hain; D2C, e-commerce aur internet companies (bade ad budgets) zyada dete hain. Jitna bada budget aapne sambhala aur ROAS dikhaya, utni salary.", en: "Agency roles start lower; D2C, e-commerce and internet companies (big ad budgets) pay more. The bigger the budgets you've managed and the ROAS you can show, the higher the pay." },
    companyTypes: ["Performance / digital agencies", "D2C aur e-commerce brands", "Edtech, fintech aur internet companies", "Freelance / consultants"],
    exampleCompanies: ["Sociomark", "Adglobal360", "Acture Media"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Performance / PPC Executive (campaign setup, reports).", en: "0-2 yrs: Performance or PPC Executive (campaign setup, reports)." },
      { hi: "2-5 saal: Performance Marketing Specialist / Senior (budgets, strategy, creatives).", en: "2-5 yrs: Performance Marketing Specialist or Senior (budgets, strategy, creatives)." },
      { hi: "5+ saal: Performance / Growth Manager, Head of Acquisition.", en: "5+ yrs: Performance or Growth Manager, Head of Acquisition." },
    ],
    sources: [
      { label: "AmbitionBox: Performance Executive ₹2.2-6.6 L (0-8 yrs); starting ~₹2.2 L", url: "https://www.ambitionbox.com/profile/performance-executive-salary", asOf: "Jan 2025" },
      { label: "AmbitionBox: Performance Marketer ₹3-18 L (Internet), ₹2.8-10 L (Marketing & Advertising)", url: "https://www.ambitionbox.com/profile/performance-marketer-salary", asOf: "2025" },
    ],
  },
  30: {
    whyItHelps: [
      { hi: "Strategy, pillars aur calendar: sirf post karna nahi, plan karke results laana.", en: "Strategy, pillars and calendars: not just posting, but planning for results." },
      { hi: "Canva, CapCut aur AI tools se tez content, plus community management aur analytics.", en: "Fast content with Canva, CapCut and AI tools, plus community management and analytics." },
      { hi: "30-day calendar + 10 posts: job interview aur freelance clients dono ke liye ready portfolio.", en: "A 30-day calendar + 10 posts: a ready portfolio for job interviews and freelance clients." },
    ],
    roles: ["Social Media Executive", "Social Media Manager", "Content Strategist (junior)", "Freelance social media manager", "Aage: Social Media Lead, Brand / Digital Marketing Manager"],
    ctc: [
      { title: "Social Media Manager", fresher: "₹1.2 L se shuru", mid: "₹1.2 - 10 L (1-8 saal)", senior: "—" },
      { title: "Social Media Manager (PayScale)", fresher: "₹1.8 L (10th percentile)", mid: "₹3.6 L (median)", senior: "₹8.5 L (90th percentile)" },
    ],
    ctcNote: { hi: "Chhoti agencies mein shuruaat kam hai; brands, D2C aur bade agencies zyada dete hain. Freelance mein 2-4 clients se alag se kamaai ho sakti hai; results wala portfolio sabse bada factor hai.", en: "Small agencies start low; brands, D2C and large agencies pay more. Freelancing with 2-4 clients can add income; a portfolio with results is the biggest factor." },
    companyTypes: ["Digital aur social media agencies", "D2C, retail aur e-commerce brands", "Edtech, media aur startups", "Freelance / personal brands"],
    exampleCompanies: ["Ketto", "Media Vidya", "Bytescare", "Urban Monkey"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Social Media Executive / Coordinator.", en: "0-2 yrs: Social Media Executive or Coordinator." },
      { hi: "2-5 saal: Social Media Manager (strategy, clients, team).", en: "2-5 yrs: Social Media Manager (strategy, clients, team)." },
      { hi: "5+ saal: Social / Brand Lead, Digital Marketing Manager, apni agency.", en: "5+ yrs: Social or Brand Lead, Digital Marketing Manager, your own agency." },
    ],
    sources: [
      { label: "AmbitionBox: Social Media Manager ₹1.2-10 L (1-8 yrs, 7.1k salaries); starting ~₹1.2 L", url: "https://www.ambitionbox.com/profile/social-media-manager-salary", asOf: "Mar 2025" },
      { label: "PayScale: Social Media Manager India median ₹3.58 L (₹1.79-8.48 L)", url: "https://www.payscale.com/research/IN/Job=Social_Media_Manager/Salary", asOf: "2026" },
    ],
  },
  31: {
    whyItHelps: [
      { hi: "Hooks, scripting aur retention: har brand ko Reels / Shorts banane wale chahiye.", en: "Hooks, scripting and retention: every brand needs people who can make Reels / Shorts." },
      { hi: "Sirf phone + CapCut se shoot aur edit: kam kharche mein shuruaat, freelance ke liye ready.", en: "Shoot and edit with just a phone + CapCut: a low-cost start, ready for freelancing." },
      { hi: "10 published videos + growth report: asli numbers wala portfolio.", en: "10 published videos + a growth report: a portfolio with real numbers." },
    ],
    roles: ["Reels / Shorts Editor", "Short-form Video Creator", "Social Media Video Executive", "Freelance video editor", "Aage: Video Lead, Content Producer, creator business"],
    ctc: [
      { title: "Video Editor", fresher: "₹1 L se shuru", mid: "₹1 - 6.6 L (1-9 saal)", senior: "Senior Editor ₹8.5 - 9.9 L (4-10 saal)" },
      { title: "Junior Video Editor", fresher: "₹1.5 - 3.5 L (fresher)", mid: "₹1.2 - 4.8 L (0-5 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Naukri ki salary kam se shuru hoti hai, par freelance Reels editing (per video ya monthly retainer) aur apna creator account kamaai badha sakte hain. Media, edtech aur bade brands zyada dete hain.", en: "Job salaries start low, but freelance Reels editing (per video or a monthly retainer) and your own creator account can raise income. Media, edtech and big brands pay more." },
    companyTypes: ["Digital aur social media agencies", "D2C brands aur startups", "Media aur edtech companies", "Creators / freelance clients"],
    exampleCompanies: ["Zee Entertainment", "Times Internet", "Pinkvilla", "AdEngage"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: Reels editor / video intern, freelance clients.", en: "0-1 yr: Reels editor or video intern, freelance clients." },
      { hi: "1-4 saal: Video Editor / Short-form lead for brands.", en: "1-4 yrs: Video Editor or short-form lead for brands." },
      { hi: "4+ saal: Content Producer, Video Lead ya apna creator / agency business.", en: "4+ yrs: Content Producer, Video Lead, or your own creator / agency business." },
    ],
    sources: [
      { label: "AmbitionBox: Video Editor ₹1-6.6 L (1-9 yrs, 11.7k salaries); Senior Editor ₹8.5-9.9 L (4-10 yrs)", url: "https://www.ambitionbox.com/profile/video-editor-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Junior Video Editor ₹1.2-4.8 L (0-5 yrs); fresher ₹1.5-3.5 L", url: "https://www.ambitionbox.com/profile/junior-video-editor-salary", asOf: "2025" },
    ],
  },
  35: {
    whyItHelps: [
      { hi: "GST returns, ITC reconciliation aur e-invoicing: har registered business ko roz chahiye.", en: "GST returns, ITC reconciliation and e-invoicing: needed every day by every registered business." },
      { hi: "Income-tax Act 2025, TDS (section 392-394) aur ROC basics: naye kanoon ke saath updated.", en: "Income-tax Act 2025, TDS (sections 392-394) and ROC basics: updated for the new law." },
      { hi: "3 mahine ka practice GST pack + compliance calendar: CA firms ke interview mein dikhane layak.", en: "A 3-month practice GST pack + compliance calendar: ready to show in CA-firm interviews." },
    ],
    roles: ["GST Executive", "Tax Associate / Assistant", "Accounts & Taxation Executive", "Compliance Executive", "Aage: Tax Consultant, Indirect Tax Manager"],
    ctc: [
      { title: "GST Executive", fresher: "₹1.2 L se shuru", mid: "₹1.2 - 8.3 L (1-11 saal)", senior: "Consulting mein ₹6.8 - 8.6 L (5 saal)" },
    ],
    ctcNote: { hi: "Chhoti CA firms mein shuruaat kam hai; Big 4, consulting aur bade corporates zyada dete hain. Tally / Zoho + Excel reconciliation skill aur CA Inter / CMA jaise qualifications se tez growth.", en: "Small CA firms start low; the Big 4, consulting and large corporates pay more. Tally / Zoho + Excel reconciliation skills and qualifications like CA Inter / CMA speed up growth." },
    companyTypes: ["CA aur tax consultancy firms", "Big 4 aur consulting (indirect tax)", "Manufacturing, trading aur e-commerce companies", "GST software / GSP companies"],
    exampleCompanies: ["RSM India", "Masters India", "Deloitte", "Karnavat & Co."],
    cities: [...METRO, "Surat", "Jaipur", "Remote"],
    growth: [
      { hi: "0-2 saal: GST / Tax Executive (returns, reconciliation).", en: "0-2 yrs: GST or Tax Executive (returns, reconciliation)." },
      { hi: "2-5 saal: Senior Tax Associate (audits, notices, advisory support).", en: "2-5 yrs: Senior Tax Associate (audits, notices, advisory support)." },
      { hi: "5+ saal: Tax / Indirect Tax Manager, apni consultancy.", en: "5+ yrs: Tax or Indirect Tax Manager, your own consultancy." },
    ],
    sources: [
      { label: "AmbitionBox: GST Executive ₹1.2-8.3 L (1-11 yrs, 917 salaries); starting ~₹1.2 L; consulting ₹6.8-8.6 L (5 yrs)", url: "https://www.ambitionbox.com/profile/gst-executive-salary", asOf: "Feb 2025" },
    ],
  },
  38: {
    whyItHelps: [
      { hi: "Premiere Pro + CapCut: agencies, media aur creators dono ki maang ke tools.", en: "Premiere Pro + CapCut: the tools agencies, media and creators all ask for." },
      { hi: "Cuts, audio mix, colour, graphics aur export: poora professional workflow, sirf effects nahi.", en: "Cuts, audio mixing, colour, graphics and export: the full professional workflow, not just effects." },
      { hi: "1 YouTube video + 5 Reels + showreel: remote editing jobs aur freelance clients ke liye portfolio.", en: "1 YouTube video + 5 Reels + a showreel: a portfolio for remote editing jobs and freelance clients." },
    ],
    roles: ["Video Editor", "YouTube Editor (remote)", "Reels / Shorts Editor", "Junior Editor (media / agency)", "Aage: Senior Editor, Post-production Lead, Colourist"],
    ctc: [
      { title: "Video Editor", fresher: "₹1 L se shuru", mid: "₹1 - 6.6 L (1-9 saal)", senior: "Senior Editor ₹8.5 - 9.9 L (4-10 saal)" },
      { title: "Junior Video Editor", fresher: "₹1.5 - 3.5 L (fresher)", mid: "₹1.2 - 4.8 L (0-5 saal)", senior: "—" },
    ],
    ctcNote: { hi: "Job salary kam se shuru hoti hai; media (jaise Zee, Times Internet), edtech aur bade creators zyada dete hain. Remote YouTube editing aur freelance retainers se kamaai kaafi badh sakti hai; showreel sabse bada factor.", en: "Job salaries start low; media (like Zee, Times Internet), edtech and big creators pay more. Remote YouTube editing and freelance retainers can raise income a lot; the showreel is the biggest factor." },
    companyTypes: ["Media aur entertainment companies", "Digital agencies aur production houses", "Edtech aur corporate video teams", "YouTube creators / freelance (remote)"],
    exampleCompanies: ["Zee Entertainment", "Times Internet", "Pinkvilla", "360 Digital Idea"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Junior / Video Editor, freelance clients.", en: "0-2 yrs: Junior or Video Editor, freelance clients." },
      { hi: "2-5 saal: Senior Editor, YouTube channel ka lead editor.", en: "2-5 yrs: Senior Editor, lead editor for a YouTube channel." },
      { hi: "5+ saal: Post-production Lead, Colourist, apna studio.", en: "5+ yrs: Post-production Lead, Colourist, your own studio." },
    ],
    sources: [
      { label: "AmbitionBox: Video Editor ₹1-6.6 L (1-9 yrs, 11.7k salaries); Zee Entertainment ₹4-8.4 L; Senior Editor ₹8.5-9.9 L (4-10 yrs)", url: "https://www.ambitionbox.com/profile/video-editor-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Junior Video Editor ₹1.2-4.8 L (0-5 yrs); fresher ₹1.5-3.5 L", url: "https://www.ambitionbox.com/profile/junior-video-editor-salary", asOf: "2025" },
    ],
  },
  44: {
    whyItHelps: [
      { hi: "Content aur copy dono: blog, ads, landing pages, emails: job descriptions mein yahi combo maanga jaata hai.", en: "Both content and copy: blogs, ads, landing pages and emails: the combination job descriptions ask for." },
      { hi: "SEO writing aur AI-assisted workflow (fact-check ke saath): 2026 ki writing jobs ki asli zaroorat.", en: "SEO writing and an AI-assisted workflow (with fact-checking): what 2026 writing jobs really need." },
      { hi: "10-piece portfolio + pitch kit: remote / freelance clients tak seedha pahunch.", en: "A 10-piece portfolio + pitch kit: direct access to remote / freelance clients." },
    ],
    roles: ["Content Writer", "Copywriter", "SEO Content Writer", "Content & Copywriter (agency)", "Aage: Senior Copywriter, Content Strategist, Content Lead"],
    ctc: [
      { title: "Copywriter and Content Writer", fresher: "₹1.8 L se shuru", mid: "₹1.8 - 7.3 L (1-8 saal)", senior: "Bengaluru mein ₹3 - 11.2 L" },
      { title: "Copywriter", fresher: "—", mid: "₹1.8 - 10 L (1-8 saal)", senior: "Copywriter Consultant ₹4 - 13.4 L (1-12 saal)" },
    ],
    ctcNote: { hi: "Agencies aur chhoti firms mein shuruaat kam; IT services (jaise Accenture, TCS), SaaS aur internet companies zyada dete hain. Freelance (per piece / retainer) se side income; strong niche + portfolio sabse bada factor.", en: "Agencies and small firms start low; IT services (like Accenture, TCS), SaaS and internet companies pay more. Freelancing (per piece / retainer) adds income; a strong niche + portfolio is the biggest factor." },
    companyTypes: ["Digital / ad agencies", "SaaS, fintech aur edtech companies", "IT services (content teams)", "Freelance / remote clients"],
    exampleCompanies: ["Accenture", "TCS", "Leo Burnett", "Cuemath"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Content Writer / Junior Copywriter.", en: "0-2 yrs: Content Writer or Junior Copywriter." },
      { hi: "2-5 saal: Senior Copywriter / SEO Content Specialist.", en: "2-5 yrs: Senior Copywriter or SEO Content Specialist." },
      { hi: "5+ saal: Content Strategist, Content Lead, Creative / Copy Head.", en: "5+ yrs: Content Strategist, Content Lead, Creative or Copy Head." },
    ],
    sources: [
      { label: "AmbitionBox: Copywriter and Content Writer ₹1.8-7.3 L (1-8 yrs); Bengaluru ₹3-11.2 L; starting ~₹1.8 L", url: "https://www.ambitionbox.com/profile/copywriter-and-content-writer-salary", asOf: "2025" },
      { label: "AmbitionBox: Copywriter ₹1.8-10 L (1-8 yrs, 2.6k salaries); Copywriter Consultant ₹4-13.4 L", url: "https://www.ambitionbox.com/profile/copywriter-salary", asOf: "Mar 2025" },
    ],
  },
  46: {
    whyItHelps: [
      { hi: "Predictive + Agile + Hybrid: naya PMP exam (July 2026) aur asli projects dono yahi maangte hain.", en: "Predictive + Agile + Hybrid: what both the new PMP exam (July 2026) and real projects ask for." },
      { hi: "Charter, WBS, critical path, EVM, risk register, Jira: interview mein dikhane layak artifacts.", en: "Charter, WBS, critical path, EVM, risk register, Jira: artifacts you can show in interviews." },
      { hi: "PMP / CAPM / PSM prep: certification ke saath Project Coordinator se Scrum Master / PM tak ka raasta.", en: "PMP / CAPM / PSM prep: with certification, a path from Project Coordinator to Scrum Master / PM." },
    ],
    roles: ["Project Coordinator", "PMO Analyst", "Scrum Master", "Project Manager", "Aage: Program Manager, Agile Coach, Delivery Manager"],
    ctc: [
      { title: "Project Coordinator (IT, Scrum skills)", fresher: "₹2.8 L (25th percentile)", mid: "₹4.9 L (median)", senior: "₹5.6 L (75th percentile)" },
      { title: "Scrum Master", fresher: "—", mid: "₹6.5 - 28 L (5-14 saal, project mgmt)", senior: "Project Manager Scrum Master ₹8.6 - 33 L (6-17 saal)" },
    ],
    ctcNote: { hi: "Seedhe Scrum Master / PM fresher roles kam hain; aam raasta Project Coordinator / PMO ya kisi domain (dev, QA, BA) se. IT services, GCCs aur product companies zyada dete hain; PMP / PSM certification aur asli project experience se growth tez.", en: "Direct fresher Scrum Master / PM roles are rare; the usual path is via Project Coordinator / PMO or a domain role (dev, QA, BA). IT services, GCCs and product companies pay more; PMP / PSM certification and real project experience speed up growth." },
    companyTypes: ["IT services aur consulting", "GCCs (global capability centres)", "Product companies aur SaaS", "Construction, manufacturing, BFSI (predictive projects)"],
    exampleCompanies: ["TCS", "Wipro", "Capgemini", "UST"],
    cities: [...METRO],
    growth: [
      { hi: "0-3 saal: Project Coordinator / PMO Analyst / Junior Scrum Master.", en: "0-3 yrs: Project Coordinator, PMO Analyst or Junior Scrum Master." },
      { hi: "3-8 saal: Scrum Master / Project Manager (PMP / PSM ke saath).", en: "3-8 yrs: Scrum Master or Project Manager (with PMP / PSM)." },
      { hi: "8+ saal: Program Manager, Delivery Manager, Agile Coach.", en: "8+ yrs: Program Manager, Delivery Manager, Agile Coach." },
    ],
    sources: [
      { label: "PayScale: Project Coordinator (IT) with ScrumMaster skills, India: median ₹4.87 L (₹2.81-5.6 L)", url: "https://www.payscale.com/research/IN/Job=Project_Coordinator%2C_Information_Technology_(IT)/Salary/c91c384e/ScrumMaster", asOf: "2025" },
      { label: "AmbitionBox: Scrum Master ₹6.5-28 L (5-14 yrs, 6.7k salaries); Project Manager Scrum Master ₹8.6-33 L (6-17 yrs)", url: "https://www.ambitionbox.com/profile/project-manager-scrum-master-salary", asOf: "Mar 2025" },
      { label: "PMI: updated PMP exam from 9 July 2026 (People 33%, Process 41%, Business Environment 26%)", url: "https://www.pmi.org/certifications/project-management-pmp/new-exam", asOf: "Dec 2026" },
    ],
  },
  47: {
    whyItHelps: [
      { hi: "ICD-10-CM, CPT, HCPCS aur modifiers: India ki US healthcare RCM industry ki core skill.", en: "ICD-10-CM, CPT, HCPCS and modifiers: the core skill of India's US-healthcare RCM industry." },
      { hi: "Billing cycle, claims aur denials: coder ke alawa AR, posting aur denial roles ke raaste bhi.", en: "The billing cycle, claims and denials: paths into AR, posting and denial roles as well as coding." },
      { hi: "100 charts + accuracy score + CPC prep: life science / pharmacy / nursing grads ke liye non-clinical career.", en: "100 charts + an accuracy score + CPC prep: a non-clinical career for life science / pharmacy / nursing grads." },
    ],
    roles: ["Medical Coder (trainee / associate)", "AR Caller", "Medical Billing Executive", "Charge Entry / Payment Posting", "Aage: Senior Coder, QA Auditor, Coding Team Lead"],
    ctc: [
      { title: "Medical Coder", fresher: "₹1.2 - 4 L (fresher)", mid: "₹1.8 - 5.1 L (healthcare / IT services)", senior: "Top tak ~₹9.4 L" },
      { title: "CPC Medical Coder", fresher: "₹0.9 - 2.9 L (fresher)", mid: "₹1.2 - 6 L", senior: "—" },
    ],
    ctcNote: { hi: "CPC jaise certification aur 95%+ accuracy se salary aur promotion tez hote hain. Night shift aam hai; Chennai, Hyderabad, Bengaluru, Noida / Gurugram, Pune mein sabse zyada openings.", en: "Certifications like the CPC and 95%+ accuracy speed up pay and promotion. Night shifts are common; the most openings are in Chennai, Hyderabad, Bengaluru, Noida / Gurugram and Pune." },
    companyTypes: ["Healthcare RCM companies", "IT / BPM companies ki healthcare divisions", "US hospital groups ke GCCs", "Medical billing firms"],
    exampleCompanies: ["Optum", "CorroHealth", "Access Healthcare", "Exela Technologies"],
    cities: ["Chennai", "Hyderabad", "Bengaluru", "Delhi NCR (Gurugram, Noida)", "Pune", "Mumbai", "Coimbatore"],
    growth: [
      { hi: "0-2 saal: Trainee / Associate Medical Coder, AR Caller.", en: "0-2 yrs: Trainee or Associate Medical Coder, AR Caller." },
      { hi: "2-5 saal: Senior Coder (specialty / inpatient), QA.", en: "2-5 yrs: Senior Coder (specialty / inpatient), QA." },
      { hi: "5+ saal: QA Auditor, Team Lead, Coding Manager, trainer.", en: "5+ yrs: QA Auditor, Team Lead, Coding Manager, trainer." },
    ],
    sources: [
      { label: "AmbitionBox: Medical Coder fresher ₹1.2-4 L; healthcare ₹1.8-5.1 L; highest ~₹9.4 L; starting ~₹1.6 L", url: "https://www.ambitionbox.com/profile/medical-coder-salary", asOf: "2025" },
      { label: "AmbitionBox: CPC Medical Coder ₹1.2-6 L; fresher ₹0.9-2.9 L", url: "https://www.ambitionbox.com/profile/cpc-medical-coder-salary", asOf: "Jun 2025" },
    ],
  },
  53: {
    whyItHelps: [
      { hi: "Salesforce duniya ka sabse bada CRM hai: admins ki maang IT services, partners aur companies sabme.", en: "Salesforce is the world's biggest CRM: admins are in demand at IT services firms, partners and companies alike." },
      { hi: "Data model, security, Flows aur dashboards: bina code ke business problems solve karna.", en: "Data model, security, Flows and dashboards: solving business problems without code." },
      { hi: "Recruitment CRM org + Platform Administrator exam prep: demo dikhane layak portfolio.", en: "A Recruitment CRM org + Platform Administrator exam prep: a portfolio you can demo." },
    ],
    roles: ["Junior Salesforce Administrator", "CRM Executive", "Salesforce Support Analyst", "Salesforce Admin (certified)", "Aage: Senior Admin, Business Analyst, Consultant, Developer"],
    ctc: [
      { title: "Salesforce Administrator", fresher: "₹3.6 L (entry median)", mid: "₹6.4 L (median; 10-90%: ₹3 L - ₹20 L)", senior: "—" },
      { title: "Salesforce Administrator (AmbitionBox)", fresher: "—", mid: "₹2.5 - 12 L", senior: "Top tak ~₹19.2 L" },
    ],
    ctcNote: { hi: "Certification + hands-on org demo se shuruaat behtar hoti hai. Salesforce partners, IT services (TCS, IBM) aur product companies mein openings; admin se BA, consultant ya developer track mein jaana aam hai.", en: "Certification + a hands-on org demo give a better start. Openings are at Salesforce partners, IT services (TCS, IBM) and product companies; moving from admin to the BA, consultant or developer track is common." },
    companyTypes: ["Salesforce implementation partners", "IT services aur consulting", "Product companies aur GCCs", "Sales-heavy companies (BFSI, real estate, edtech)"],
    exampleCompanies: ["TCS", "IBM", "Cloud Analogy", "Jio"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Junior Admin / CRM Executive / Support Analyst.", en: "0-2 yrs: Junior Admin, CRM Executive or Support Analyst." },
      { hi: "2-5 saal: Salesforce Admin / Advanced Admin, Business Analyst.", en: "2-5 yrs: Salesforce Admin or Advanced Admin, Business Analyst." },
      { hi: "5+ saal: Consultant, Solution Architect track, ya Developer.", en: "5+ yrs: Consultant, the Solution Architect track, or Developer." },
    ],
    sources: [
      { label: "PayScale: Salesforce Administrator India median ₹6.37 L (₹3.02 L - ₹2 M); entry-level median ₹3.62 L", url: "https://www.payscale.com/research/IN/Job=Salesforce_Administrator/Salary", asOf: "2026" },
      { label: "AmbitionBox: Salesforce Administrator ₹2.5-12 L (7.3k salaries); highest ~₹19.2 L", url: "https://www.ambitionbox.com/profile/salesforce-administrator-salary", asOf: "Mar 2025" },
    ],
  },
  2: {
    whyItHelps: [
      { hi: "LLM APIs, RAG, tools aur memory: GenAI / LLM Developer job descriptions ki core skills.", en: "LLM APIs, RAG, tools and memory: the core skills in GenAI / LLM Developer job descriptions." },
      { hi: "LangChain / LangGraph se agents aur Streamlit / FastAPI deploy: notebook se aage, live product.", en: "Agents with LangChain / LangGraph and deployment with Streamlit / FastAPI: beyond the notebook, a live product." },
      { hi: "Deployed business agent + evaluation: freshers ko bhi GenAI roles mein alag dikhata hai.", en: "A deployed business agent + evaluation: makes even freshers stand out for GenAI roles." },
    ],
    roles: ["AI Engineer (GenAI / LLM)", "LLM Application Developer", "Python Developer (AI)", "AI Automation Engineer", "Aage: Senior AI Engineer, AI Architect"],
    ctc: [
      { title: "AI Engineer", fresher: "₹3 - 22 L (fresher range)", mid: "₹4 - 30 L (IT services)", senior: "Top tak ~₹44 L" },
      { title: "Generative AI Developer", fresher: "—", mid: "₹4.1 L (1-3 saal avg), ₹5.8 L (3-6 saal)", senior: "₹30.9 L (9-12 saal avg)" },
    ],
    ctcNote: { hi: "Range bahut chaudi hai: IT services mein shuruaat kam, par deployed GenAI projects wale freshers product companies / startups mein kaafi zyada paate hain. Live projects aur evaluation sabse bada factor.", en: "The range is very wide: IT services start lower, but freshers with deployed GenAI projects get much more at product companies / startups. Live projects and evaluation are the biggest factor." },
    companyTypes: ["AI startups aur product companies", "IT services aur consulting (GenAI practices)", "GCCs aur enterprises (internal AI tools)", "Freelance / automation agencies"],
    exampleCompanies: ["Accenture", "Cognizant", "Capgemini", "Genpact"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-2 saal: Junior AI / Python Developer, LLM apps.", en: "0-2 yrs: Junior AI or Python Developer, LLM apps." },
      { hi: "2-5 saal: AI Engineer (RAG, agents, evaluation, production).", en: "2-5 yrs: AI Engineer (RAG, agents, evaluation, production)." },
      { hi: "5+ saal: Senior AI Engineer, AI Architect, AI team lead.", en: "5+ yrs: Senior AI Engineer, AI Architect, AI team lead." },
    ],
    sources: [
      { label: "AmbitionBox: AI Engineer fresher ₹3-22 L; IT services ₹4-30 L; highest ~₹44 L", url: "https://www.ambitionbox.com/profile/ai-engineer-salary", asOf: "2025" },
      { label: "upGrad (AmbitionBox data): GenAI Developer ₹4.1 L (1-3 yrs), ₹5.8 L (3-6 yrs), ₹30.9 L (9-12 yrs)", url: "https://www.upgrad.com/blog/genai-developer-salary/", asOf: "2026" },
    ],
  },
  5: {
    whyItHelps: [
      { hi: "No-code + AI se hafton mein MVP: startups aur small businesses isi ke liye freelancers dhoondhte hain.", en: "An MVP in weeks with no-code + AI: exactly what startups and small businesses hire freelancers for." },
      { hi: "Database, AI API, login aur payments: poora app banana, sirf design nahi.", en: "Database, AI API, login and payments: building a whole app, not just a design." },
      { hi: "Live AI app + case study: job aur freelance clients dono ke liye proof.", en: "A live AI app + case study: proof for both jobs and freelance clients." },
    ],
    roles: ["No-code Developer", "MVP Builder (freelance)", "Bubble / FlutterFlow Developer", "Internal Tools Builder", "Aage: Product Builder, apna SaaS / agency"],
    ctc: [
      { title: "No-code Developer", fresher: "₹3.1 L (25th percentile)", mid: "₹7.6 L (average)", senior: "₹17 L (75th percentile)" },
      { title: "Bubble.io Developer", fresher: "₹4.9 L (25th percentile)", mid: "₹7.3 L (median)", senior: "₹14.6 L (75th percentile)" },
    ],
    ctcNote: { hi: "Data kam salaries pe hai, isliye range chaudi hai. Is skill mein freelancing aur project-based kamaai (MVP per project) aam hai; portfolio aur clients ke results sabse bada factor.", en: "Data comes from few salaries, so the range is wide. Freelancing and project-based income (per MVP) are common for this skill; a portfolio and client results are the biggest factor." },
    companyTypes: ["Startups aur founders", "Small businesses aur agencies", "Companies ki internal tools teams", "Freelance platforms (Upwork, Fiverr)"],
    exampleCompanies: ["Startups", "Digital agencies", "SMEs"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: freelance MVPs, junior no-code developer.", en: "0-1 yr: freelance MVPs, junior no-code developer." },
      { hi: "1-3 saal: no-code / low-code developer, internal tools, retainers.", en: "1-3 yrs: no-code / low-code developer, internal tools, retainers." },
      { hi: "3+ saal: product builder, apni no-code agency ya SaaS.", en: "3+ yrs: product builder, your own no-code agency or SaaS." },
    ],
    sources: [
      { label: "Glassdoor: No-code Developer India avg ₹7.6 L; 25th-75th percentile ₹3.13-17 L (small sample)", url: "https://www.glassdoor.co.in/Salaries/no-code-developer-salary-SRCH_KO0,17.htm", asOf: "2026" },
      { label: "Flexiple: Bubble.io Developer India median ₹7.3 L; middle 50% ₹4.9-14.6 L", url: "https://flexiple.com/salary/bubble-io", asOf: "Aug 2026" },
    ],
  },
  12: {
    whyItHelps: [
      { hi: "Azure India ke enterprises, banks aur IT services mein bada cloud hai; AZ-900 cloud career ki pehli seedhi.", en: "Azure is a big cloud for Indian enterprises, banks and IT services; AZ-900 is the first step of a cloud career." },
      { hi: "Cloud concepts, identity, governance aur cost: IT support se cloud support tak jaane ki basic language.", en: "Cloud concepts, identity, governance and cost: the basic language for moving from IT support to cloud support." },
      { hi: "Documented VM + storage lab: interview mein dikhane layak hands-on proof.", en: "A documented VM + storage lab: hands-on proof to show in interviews." },
    ],
    roles: ["Cloud Support Associate", "Azure Support Engineer (L1)", "Associate Cloud Engineer", "IT Support with cloud", "Aage: Azure Administrator (AZ-104), Cloud Engineer"],
    ctc: [
      { title: "Associate Cloud Engineer", fresher: "₹2.5 L", mid: "₹5-6 L", senior: "₹10 L" },
      { title: "Azure Cloud Engineer (2+ yrs)", fresher: "₹3.5 L", mid: "₹7-8 L", senior: "₹14 L" },
      { title: "Azure Cloud Administrator", fresher: "₹3.7 L", mid: "₹6-7 L", senior: "₹12 L" },
    ],
    ctcNote: { hi: "AZ-900 akela job nahi dilata; ye entry-level certificate hai. Hands-on labs, AZ-104 jaisa agla cert aur IT support / Linux / networking basics se salary badhti hai.", en: "AZ-900 alone doesn't land a job; it's an entry-level certificate. Hands-on labs, a next cert like AZ-104 and IT support / Linux / networking basics raise salaries." },
    companyTypes: ["IT services aur consulting", "Managed service providers (MSPs)", "Banks, fintech aur enterprises", "Microsoft partners"],
    exampleCompanies: ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini", "HCLTech"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: cloud / IT support, L1 Azure support, AZ-900 + AZ-104 prep.", en: "0-1 yr: cloud / IT support, L1 Azure support, AZ-900 + AZ-104 prep." },
      { hi: "1-3 saal: Azure Administrator, Cloud Engineer.", en: "1-3 yrs: Azure Administrator, Cloud Engineer." },
      { hi: "3+ saal: Senior Cloud Engineer, DevOps, Azure Solutions Architect (AZ-305).", en: "3+ yrs: Senior Cloud Engineer, DevOps, Azure Solutions Architect (AZ-305)." },
    ],
    sources: [
      { label: "AmbitionBox: Azure Cloud Engineer India ₹3.5-14 L (1.8k salaries, 2+ yrs)", url: "https://ambitionbox.com/profile/azure-cloud-engineer-salary", asOf: "Mar 2025" },
      { label: "AmbitionBox: Associate Cloud Engineer India ₹2.5-10 L", url: "https://ambitionbox.com/profile/associate-cloud-engineer-salary", asOf: "2025" },
      { label: "AmbitionBox: Azure Cloud Administrator India ₹3.7-12 L", url: "https://ambitionbox.com/profile/azure-cloud-administrator-salary", asOf: "2025" },
      { label: "Microsoft Learn: AZ-900 study guide (skills measured)", url: "https://learn.microsoft.com/credentials/certifications/resources/study-guides/az-900", asOf: "Jan 2026" },
    ],
  },
  13: {
    whyItHelps: [
      { hi: "GCP data, AI aur Kubernetes ke liye popular; India mein Google Cloud partners aur IT services GCP engineers dhoondhte hain.", en: "GCP is popular for data, AI and Kubernetes; Google Cloud partners and IT services in India look for GCP engineers." },
      { hi: "IAM, Compute, GKE, networking, storage aur monitoring: Associate Cloud Engineer ka poora daily kaam.", en: "IAM, Compute, GKE, networking, storage and monitoring: an Associate Cloud Engineer's whole daily job." },
      { hi: "3-tier app + cost report: interview mein hands-on proof aur ACE exam ki taiyari ek saath.", en: "A 3-tier app + cost report: hands-on interview proof and ACE exam prep together." },
    ],
    roles: ["Associate Cloud Engineer", "GCP Engineer", "Cloud Support Engineer", "Junior DevOps (GCP)", "Aage: Professional Cloud Architect / DevOps Engineer"],
    ctc: [
      { title: "Cloud Engineer (all clouds)", fresher: "₹5 L", mid: "₹10.7 L (average)", senior: "₹18 L+" },
      { title: "GCP Engineer", fresher: "₹4 L", mid: "₹11.7 L (median)", senior: "₹20 L" },
    ],
    ctcNote: { hi: "Experience ke saath range badi hai; ACE certificate + Kubernetes + Terraform + Linux skills se offers behtar. Bina experience fresher offers zyada tar neeche ki range mein.", en: "The range widens with experience; ACE + Kubernetes + Terraform + Linux skills improve offers. Fresher offers without experience are mostly at the lower end." },
    companyTypes: ["Google Cloud partners aur consultancies", "IT services companies", "Product startups aur data / AI companies", "Telecom aur retail enterprises"],
    exampleCompanies: ["TCS", "Infosys", "Wipro", "Accenture", "Tech Mahindra", "Capgemini", "Deloitte"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: cloud support, junior GCP engineer, ACE certification.", en: "0-1 yr: cloud support, junior GCP engineer, ACE certification." },
      { hi: "1-3 saal: GCP / Cloud Engineer, GKE + Terraform.", en: "1-3 yrs: GCP / Cloud Engineer, GKE + Terraform." },
      { hi: "3+ saal: Senior Cloud / DevOps Engineer, Professional Cloud Architect.", en: "3+ yrs: Senior Cloud / DevOps Engineer, Professional Cloud Architect." },
    ],
    sources: [
      { label: "Indeed India: Cloud Engineer average ₹10,74,920 / yr (116 salaries)", url: "https://in.indeed.com/career/cloud-engineer/salaries", asOf: "Sep 2026" },
      { label: "Flexiple: GCP Engineer India median ₹11.7 L", url: "https://flexiple.com/salary/google-cloud-platform", asOf: "Aug 2026" },
      { label: "AmbitionBox: GCP Engineer in IT services ₹3.7-20 L", url: "https://ambitionbox.com/profile/gcp-engineer-salary", asOf: "2025" },
      { label: "Google Cloud: Associate Cloud Engineer certification page", url: "https://cloud.google.com/learn/certification/cloud-engineer", asOf: "2026" },
    ],
  },
  17: {
    whyItHelps: [
      { hi: "Har bank, fintech aur SaaS company ko regular VAPT chahiye (RBI, CERT-In, client audits); trained pentesters kam hain.", en: "Every bank, fintech and SaaS company needs regular VAPT (RBI, CERT-In, client audits); trained pentesters are scarce." },
      { hi: "Recon, scanning, OWASP Top 10, lab exploitation aur report writing: junior VAPT analyst ka poora workflow.", en: "Recon, scanning, OWASP Top 10, lab exploitation and report writing: a junior VAPT analyst's whole workflow." },
      { hi: "Legal practice-lab pentest report: interview aur bug bounty dono ke liye portfolio.", en: "A legal practice-lab pentest report: a portfolio for both interviews and bug bounties." },
    ],
    roles: ["VAPT Analyst", "Junior Penetration Tester", "Web Application Security Tester", "Bug Bounty Hunter (freelance)", "Aage: Senior Pentester, Red Team, AppSec Engineer"],
    ctc: [
      { title: "Penetration Tester (0-2 yrs)", fresher: "₹3 L", mid: "₹4.6 L (median)", senior: "₹8 L" },
      { title: "Penetration Tester (2-5 yrs)", fresher: "₹5 L", mid: "₹8 L (median)", senior: "₹15 L" },
      { title: "Penetration Tester (5-8 yrs)", fresher: "₹10 L", mid: "₹15.4 L (median)", senior: "₹25 L+" },
    ],
    ctcNote: { hi: "Shuruaati salary kam ho sakti hai; certifications (CEH, eJPT, OSCP), bug bounty record aur lab writeups se growth tez hoti hai. Bug bounty kamaai fixed nahi hoti.", en: "Starting salaries can be low; certifications (CEH, eJPT, OSCP), a bug bounty record and lab write-ups speed up growth. Bug bounty income isn't fixed." },
    companyTypes: ["Cybersecurity consulting / VAPT firms", "CERT-In empanelled auditors", "Banks, fintech aur SaaS companies", "Big 4 aur IT services security teams"],
    exampleCompanies: ["Deloitte", "EY", "KPMG", "PwC", "TCS", "Wipro", "Quick Heal"],
    cities: [...METRO, "Remote"],
    growth: [
      { hi: "0-1 saal: VAPT analyst / intern, eJPT ya CEH, labs aur writeups.", en: "0-1 yr: VAPT analyst / intern, eJPT or CEH, labs and write-ups." },
      { hi: "1-3 saal: Penetration Tester, web + network + API testing, OSCP.", en: "1-3 yrs: Penetration Tester, web + network + API testing, OSCP." },
      { hi: "3+ saal: Senior Pentester, Red Team, AppSec / Security Consultant.", en: "3+ yrs: Senior Pentester, Red Team, AppSec / Security Consultant." },
    ],
    sources: [
      { label: "Flexiple: Penetration Tester India median by experience (₹4.6 L at 0-2 yrs, ₹8 L at 2-5, ₹15.4 L at 5-8)", url: "https://flexiple.com/salary/penetration-tester", asOf: "Aug 2026" },
      { label: "PayScale: Penetration Tester India average base ₹5.16 L", url: "https://www.payscale.com/research/IN/Job=Penetration_Tester/Salary", asOf: "2026" },
      { label: "Indeed India: Penetration Tester average ₹17.3 L (13 salaries)", url: "https://in.indeed.com/salaries/penetration-tester-Salaries", asOf: "Jan 2026" },
    ],
  },
};

const CATEGORY_EMPLOYERS: Record<string, string[]> = {
  ai: ["AI startups", "IT services aur consulting", "Product companies"],
  data: ["Analytics firms", "IT services", "BFSI", "E-commerce"],
  cloud: ["IT services aur consulting", "Cloud partners aur MSPs", "Product companies"],
  security: ["Big 4 aur consulting", "Managed SOC providers", "BFSI"],
  dev: ["IT services", "Product companies aur SaaS", "Startups"],
  marketing: ["Digital agencies", "E-commerce aur D2C brands", "SMEs"],
  finance: ["CA firms", "Finance KPOs", "Trading aur manufacturing firms"],
  creative: ["Agencies", "Media aur brands", "Freelance clients"],
  business: ["BFSI", "BPO / KPO", "Startups aur SMEs", "IT services"],
  emerging: ["IT services aur consulting", "Product companies", "Startups"],
};

interface CourseLike { num: number; category: string; outcome: string; capstone: string }

// Always returns a scope: researched data where we have it, otherwise a safe
// fallback built from the course's own outcome and capstone (no salary numbers).
export function scopeFor(c: CourseLike): CareerScope {
  const known = CAREER_SCOPE[c.num];
  if (known) return known;
  const roles = c.outcome.split(/[;,]/).map((r) => r.trim()).filter((r) => r && !/prep$/i.test(r));
  return {
    whyItHelps: [
      { hi: `Is course ke baad: ${c.outcome}.`, en: `After this course: ${c.outcome}.` },
      { hi: `Portfolio project: ${c.capstone}.`, en: `Portfolio project: ${c.capstone}.` },
      { hi: "Har lesson practical hai: interview mein bolne aur dikhane layak skill.", en: "Every lesson is practical: skills you can talk about and show in interviews." },
    ],
    roles: roles.length ? roles : [c.outcome],
    ctcNote: { hi: "Is course ki salary research jald add hogi; tab tak upar diye roles ke liye Naukri/AmbitionBox pe current range dekhein.", en: "Salary research for this course is coming soon; meanwhile check current ranges for these roles on Naukri or AmbitionBox." },
    companyTypes: CATEGORY_EMPLOYERS[c.category] ?? ["IT services", "Startups aur SMEs"],
    cities: METRO,
    growth: [
      { hi: "0-1 saal: entry-level role, capstone ko portfolio mein rakho.", en: "0-1 yr: an entry-level role, with the capstone in your portfolio." },
      { hi: "2-4 saal: specialist ya senior role; related course se skill badhao.", en: "2-4 yrs: specialist or senior role; add skills with a related course." },
      { hi: "5+ saal: lead ya manager track.", en: "5+ yrs: lead or manager track." },
    ],
    sources: [],
  };
}

export const careerScope = (num: number): CareerScope | undefined => CAREER_SCOPE[num];
