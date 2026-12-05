export interface Category {
  id: string;
  name: string;
  tint: string;
  text: string;
}

export const CATEGORIES: Category[] = [
  { id: "ai", name: "AI & Automation", tint: "#FDEDEA", text: "#B83B2D" },
  { id: "data", name: "Data & Analytics", tint: "#E0F2FE", text: "#0369A1" },
  { id: "cloud", name: "Cloud & DevOps", tint: "#EDE9FE", text: "#6D28D9" },
  { id: "security", name: "Cybersecurity", tint: "#DCFCE7", text: "#15803D" },
  { id: "dev", name: "Web & App Dev", tint: "#FEF3C7", text: "#B45309" },
  { id: "marketing", name: "Digital Marketing", tint: "#FCE7F3", text: "#BE185D" },
  { id: "finance", name: "Finance & Accounting", tint: "#CCFBF1", text: "#0F766E" },
  { id: "business", name: "Business, HR & BFSI", tint: "#FEF9C3", text: "#A16207" },
  { id: "creative", name: "Creative & Design", tint: "#FFEDD5", text: "#C2410C" },
  { id: "freelance", name: "Freelancing & Remote", tint: "#E0E7FF", text: "#4338CA" },
  { id: "emerging", name: "Healthcare IT & Emerging", tint: "#F1F5F9", text: "#334155" },
];

export interface Course {
  num: number;
  slug: string;
  title: string;
  category: string;
  audience: string;
  level: string;
  weeks: number;
  modules: string[];
  capstone: string;
  outcome: string;
  phase: 1 | 2 | 3 | 4;
}

type Row = [number, string, string, string, string, number, string, string, string, 1 | 2 | 3 | 4];

const rows: Row[] = [
  [1, "AI Prompt Engineering Masterclass", "ai", "Sab: students, freshers, working pros", "Beginner", 3, "LLM kaise sochta hai · Prompt frameworks (role, context, format) · Chain-of-thought · Image / video prompts · Prompt library banana", "Apne field ke liye 50-prompt library + before / after results", "Har job mein productivity; Prompt Specialist, AI Content roles", 1],
  [2, "Build AI Agents with LangChain & Python", "ai", "Python jaanne wale devs, CS students", "Intermediate", 8, "Python refresh · LLM APIs · RAG (apne documents se chat) · Tools aur agents · Memory · Deploy (Streamlit / FastAPI)", "Ek business agent (resume screener ya support bot), deployed", "AI Engineer, LLM Developer, AI freelancing", 4],
  [3, "Workflow Automation (Make / Zapier / n8n)", "ai", "Ops, HR, marketing, freelancers", "Beginner-Int", 5, "Triggers, actions, logic · Sheets / Gmail / CRM integrations · Webhooks aur APIs · AI steps · Error handling", "Lead-to-CRM automation, demo video ke saath", "Automation Specialist, Ops Executive, freelance gigs", 2],
  [4, "ChatGPT & AI Tools for Business", "ai", "Business owners, managers, jobseekers", "Beginner", 2, "Writing, email, research · Excel / data with AI · Presentations · Meeting notes · AI ethics aur data safety", "Apne role ka AI workflow playbook (5 tasks, time saved)", "Har role mein productivity; interview mein strong point", 1],
  [5, "No-Code AI App Building", "ai", "Non-coders, founders, freelancers", "Beginner-Int", 5, "No-code platforms · Databases · AI API connect · Auth aur payments · Launch", "Ek working AI app, live link", "No-code Developer, MVP builder, freelancing", 4],
  [6, "Data Analytics with Excel & Power BI", "data", "Freshers (any degree), MIS, ops", "Beginner", 8, "Excel formulas, pivot, lookup · Data cleaning · Power Query · Power BI data model · DAX basics · Dashboard storytelling", "Sales / HR dashboard on real dataset, published link", "Data Analyst, MIS Executive, Reporting Analyst", 1],
  [7, "Python for Data Science", "data", "Engineering / science grads, analysts", "Intermediate", 10, "Python basics · NumPy, Pandas · EDA · Visualization · Statistics · ML intro (scikit-learn)", "End-to-end prediction project on GitHub", "Junior Data Scientist, Data Analyst (Python)", 3],
  [8, "SQL for Business Intelligence", "data", "Analysts, freshers, developers", "Beginner-Int", 5, "SELECT, filters · Joins · Group by · Subqueries, CTE · Window functions · Business case queries", "20 business questions on an e-commerce database", "SQL Analyst, BI Analyst", 2],
  [9, "Data Visualization & Dashboarding", "data", "Analysts, marketers, managers", "Beginner-Int", 4, "Sahi chart kaise chunein · Design principles · Tableau / Power BI / Looker Studio · KPI design · Data storytelling", "Executive dashboard + 5-slide insight deck", "Dashboard Developer, BI Analyst", 3],
  [10, "Business Analytics & Decision Making", "data", "MBA students, managers, analysts", "Intermediate", 6, "Problem framing · KPIs aur metrics · A/B testing · Forecasting basics · Case studies · Insight se recommendation", "Business case analysis + management deck", "Business Analyst, Strategy Analyst", 3],
  [11, "AWS Cloud Practitioner", "cloud", "Freshers, non-tech to tech switchers", "Beginner", 4, "Cloud concepts · EC2, S3, IAM, VPC basics · Billing aur pricing · Security · Exam practice tests", "Static website on S3 + architecture diagram", "Cloud Support Associate; AWS exam prep", 2],
  [12, "Microsoft Azure Fundamentals (AZ-900)", "cloud", "Freshers, IT support", "Beginner", 3, "Cloud concepts · Azure services · Identity (Entra ID) · Governance · Pricing · Mock tests", "Azure VM + storage setup, documented", "Azure Support, Cloud Associate; AZ-900 prep", 4],
  [13, "Google Cloud Associate Engineer", "cloud", "IT pros, cloud beginners", "Intermediate", 8, "Projects aur IAM · Compute Engine · GKE basics · Networking · Storage, SQL · Monitoring · Exam prep", "3-tier app on GCP + cost report", "Cloud Engineer; Associate Cloud Engineer prep", 4],
  [14, "DevOps with Docker & Kubernetes", "cloud", "Developers, sysadmins, cloud learners", "Intermediate", 10, "Git · Linux refresh · Docker · CI/CD · Kubernetes · Terraform basics · Monitoring", "Full CI/CD pipeline: code → Docker → K8s", "DevOps Engineer, junior SRE, Cloud Engineer", 3],
  [15, "Linux for Beginners (Server Admin)", "cloud", "Sab IT aspirants", "Beginner", 4, "File system, commands · Users aur permissions · Processes · Networking basics · Shell scripting · Web server setup", "Linux web server + backup script", "Linux Admin, IT Support", 2],
  [16, "Cybersecurity Fundamentals (Security+)", "security", "IT freshers, network / support staff", "Beginner", 8, "Threats aur attacks · Network security · Identity aur access · Cryptography basics · Risk aur compliance · Exam practice", "Home lab: SIEM logs se incident report", "SOC Analyst L1, Security Analyst; Security+ prep", 2],
  [17, "Ethical Hacking & Penetration Testing", "security", "Security basics wale learners", "Intermediate", 10, "Legal aur ethics · Recon · Scanning · OWASP Top 10 · Lab exploitation · Report writing", "Practice-lab pentest report", "VAPT Analyst, Junior Pentester, bug bounty", 4],
  [18, "Network Security & Firewall Management", "security", "Network engineers, IT admins", "Intermediate", 6, "TCP/IP, subnetting · Firewall rules · VPN · IDS/IPS · Segmentation · Hands-on labs", "Small office network design + firewall policy", "Network Security Engineer, Firewall Admin", 4],
  [19, "Digital Forensics & Incident Response", "security", "Security analysts, SOC staff", "Intermediate", 8, "IR lifecycle · Evidence handling · Disk aur memory forensics · Log analysis · Malware triage · Reporting", "Simulated breach investigation + IR report", "IR Analyst, Forensics Analyst, SOC L2", 4],
  [20, "Cloud Security Essentials", "security", "Cloud learners, security pros", "Intermediate", 6, "Shared responsibility · IAM best practices · Encryption · Cloud logging · Misconfig detection · Compliance", "Cloud account security audit + fix list", "Cloud Security Analyst, junior DevSecOps", 4],
  [21, "Full-Stack Web Development", "dev", "Freshers, career switchers (zero se)", "Beginner", 20, "HTML, CSS · JavaScript · Git · React · Node + Express · MongoDB / SQL · Auth · Deploy · AI coding tools", "Full-stack app (job portal) with login, live", "Full-Stack / Frontend / Backend Developer", 3],
  [22, "Next.js & Node.js", "dev", "React jaanne wale developers", "Intermediate", 8, "Routing · Server components · APIs · Databases (Prisma) · Auth · Payments · Performance · Deploy", "SaaS-style app with payments, live", "Next.js Developer, Full-Stack Developer", 4],
  [23, "Mobile App Development (Flutter / React Native)", "dev", "JS / programming basics wale", "Intermediate", 12, "Basics · UI widgets · Navigation · State management · APIs · Firebase · Play Store publish", "App published on Play Store (ya test track)", "Mobile App Developer, freelance apps", 4],
  [24, "WordPress Building & Freelancing", "dev", "Non-coders, freelancers, small biz", "Beginner", 5, "Domain aur hosting · Themes, Elementor · WooCommerce · SEO basics · Speed aur security · Client handling", "3 client-style websites", "WordPress Developer, freelancing income", 2],
  [25, "UI/UX Design with Figma", "dev", "Design-minded freshers, devs, marketers", "Beginner-Int", 8, "Design thinking · User research · Wireframes · Figma (auto layout, components) · Prototyping · Usability testing · Case studies", "2 case studies, Behance portfolio", "UI/UX Designer, junior Product Designer", 3],
  [26, "Digital Marketing Complete Course", "marketing", "Freshers, business owners, switchers", "Beginner", 12, "Marketing funnel · Website basics · SEO · Social media · Paid ads · Email · Analytics (GA4) · AI tools", "30-day marketing plan + execution report", "Digital Marketing Executive, freelancer", 1],
  [27, "SEO Mastery", "marketing", "Marketers, writers, site owners", "Beginner-Int", 6, "Keyword research · On-page · Technical SEO · Content strategy · Link building · Local SEO · AI search", "Website SEO audit + 3-month plan", "SEO Executive, SEO Specialist", 3],
  [28, "Meta & Google Paid Ads", "marketing", "Marketers, business owners", "Intermediate", 6, "Campaign structure · Targeting · Creatives · Google Search aur PMax · Tracking (pixel, GA4) · Optimization", "Small live / sandbox campaign + report", "Performance Marketer, PPC Executive", 3],
  [29, "Email Marketing & List Building", "marketing", "Marketers, creators, D2C owners", "Beginner", 4, "Lead magnets · Email tools · Copywriting · Automation sequences · Deliverability · Metrics", "5-email welcome sequence + landing page", "Email Marketing / CRM Executive", 4],
  [30, "Social Media Management & Content Strategy", "marketing", "Freshers, creators, small agencies", "Beginner", 6, "Platform strategy · Content pillars · Content calendar · Design tools · Community management · Analytics", "30-day calendar + 10 ready posts", "Social Media Manager, freelancer", 3],
  [31, "Short-Form Video Marketing", "marketing", "Creators, marketers, business owners", "Beginner", 4, "Hooks aur scripting · Mobile shooting · CapCut editing · Trends · Reels / Shorts algorithms · Repurposing", "10 short videos + growth report", "Short-form Video Creator, Reels Editor", 3],
  [32, "Accounting & Bookkeeping", "finance", "Commerce students, freshers, small biz", "Beginner", 6, "Basics · Journal, ledger · Trial balance · P&L aur balance sheet · Bank reconciliation · Excel for accounts", "1 month books of a small business", "Accounts Executive, Bookkeeper", 4],
  [33, "Tally Prime / QuickBooks", "finance", "Commerce grads, accountants", "Beginner", 4, "Company setup · Vouchers · Inventory · GST in Tally · Payroll · Reports · QuickBooks", "Full-year data of a trading company + reports", "Tally Operator, Accountant, US bookkeeping", 2],
  [34, "Financial Modelling & Valuation", "finance", "Finance / MBA students, analysts", "Advanced", 8, "Advanced Excel · Statement analysis · 3-statement model · DCF · Relative valuation · Pitch deck", "Listed company model + valuation report", "Financial Analyst, Equity Research", 4],
  [35, "GST, Taxation & Compliance", "finance", "Accountants, commerce grads", "Intermediate", 6, "GST registration, returns · ITC · E-invoicing · Income tax basics · TDS · ROC basics", "3 months GST returns (practice data)", "GST Executive, Tax Associate", 3],
  [36, "Stock Market & Trading Fundamentals", "finance", "Students, working pros, beginners", "Beginner", 5, "Market basics · Fundamental analysis · Technical analysis · Risk management · Mutual funds · Psychology", "Paper-trading portfolio + research report (no real money)", "Financial literacy; Research Associate roles", 4],
  [37, "Graphic Design (Canva & Adobe)", "creative", "Creative freshers, marketers", "Beginner", 8, "Design principles · Canva pro · Photoshop · Illustrator · Branding · AI design tools", "Brand identity kit", "Graphic Designer, Social Media Designer", 2],
  [38, "Video Editing (Premiere Pro / CapCut)", "creative", "Creators, freshers, marketers", "Beginner", 6, "Editing workflow · Cuts aur pacing · Audio · Colour correction · Titles · YouTube vs Reels · Export", "1 YouTube video + 5 Reels portfolio", "Video Editor, YouTube editor (remote)", 3],
  [39, "Motion Graphics & After Effects", "creative", "Designers, video editors", "Intermediate", 8, "Interface · Keyframes · Easing · Shape animation · Text animation · Logo reveal · Explainers", "30-sec explainer + logo animation", "Motion Graphics Designer", 4],
  [40, "Photography & Photo Editing", "creative", "Hobbyists, creators, sellers", "Beginner", 5, "Camera / mobile basics · Composition · Lighting · Product aur portrait · Lightroom · Retouching", "20-photo themed portfolio", "Photographer, Photo Editor", 4],
  [41, "3D Design & Product Visualization (Blender)", "creative", "Designers, architects, creators", "Intermediate", 10, "Interface · Modeling · Materials · Lighting · Rendering · Product animation", "Photoreal product render + turntable", "3D Artist, Product Visualizer", 4],
  [42, "Freelancing on Upwork & Fiverr", "freelance", "Kisi bhi skill wale learners", "Beginner", 3, "Niche · Profile aur gig · Proposals · Pricing · Client communication · Reviews · Payments aur tax", "Live profile + 10 proposals + first-client plan", "Freelance income", 1],
  [43, "Virtual Assistant Business Setup", "freelance", "Graduates, homemakers, career-break pros", "Beginner", 4, "VA services · Email, calendar, docs · Google Workspace, Notion, Trello · AI tools · Onboarding · Pricing", "VA package + portfolio + mock client tasks", "Virtual / Executive Assistant (remote)", 4],
  [44, "Copywriting & Content Writing", "freelance", "Writers, students, marketers", "Beginner", 6, "Fundamentals · AIDA, PAS · Blog / SEO writing · Ad copy · Landing pages · AI-assisted writing", "10-piece writing portfolio", "Content Writer, Copywriter", 3],
  [45, "LinkedIn Profile & Personal Branding", "freelance", "Freshers, jobseekers, professionals", "Beginner", 2, "Profile optimization · Headline aur about · Posting · Networking aur DMs · Recruiter search · Job search strategy", "Optimized profile + 4-week posting plan", "More recruiter views and interview calls", 1],
  [46, "Project Management (PMP / Agile / Scrum)", "freelance", "Experienced pros, team leads", "Intermediate", 8, "PM lifecycle · Scope, time, cost · Risk · Agile aur Scrum · Jira · Stakeholders · Exam prep", "Full project plan: charter, WBS, schedule, risks, sprint board", "Project Coordinator, Scrum Master, PM", 3],
  [47, "Medical Coding & Billing (ICD-10)", "emerging", "Life science, pharmacy, nursing grads", "Beginner-Int", 10, "Terminology · Anatomy basics · ICD-10-CM · CPT aur HCPCS · US billing cycle · Claims aur denials · Exam prep", "100 patient charts coded, accuracy score", "Medical Coder, AR Caller, Billing Executive", 3],
  [48, "Health Data & EHR Management", "emerging", "Healthcare staff, IT freshers, coders", "Beginner-Int", 6, "Healthcare data · EHR concepts · HL7, FHIR intro · Data privacy · Health analytics in Excel / SQL", "Hospital quality dashboard + privacy checklist", "EHR Specialist, Healthcare Data Analyst", 4],
  [49, "SAP Basics for Business (ERP)", "emerging", "Commerce / MBA grads, ops / finance", "Beginner", 6, "ERP concepts · SAP navigation · FI, MM, SD overview · Procure-to-pay · Order-to-cash · Reports", "End-to-end purchase-to-payment process", "SAP End User, SAP Support", 4],
  [50, "Supply Chain & Logistics Management", "emerging", "Freshers, ops staff, MBA students", "Beginner-Int", 6, "SCM basics · Procurement · Inventory · Warehousing · Transportation · Forecasting · Excel tools", "Inventory optimization case + Excel model", "Supply Chain Executive, Logistics Coordinator", 4],
  [51, "Software Testing (Manual + Automation)", "dev", "Freshers (BCA, B.Tech, BSc), non-coders moving to tech", "Beginner", 8, "SDLC aur STLC · Test cases aur bug reports · JIRA · API testing (Postman) · SQL for testers · Selenium / Playwright automation · AI testing tools", "E-commerce site ka test suite: 50 test cases + automation scripts on GitHub", "QA / Test Engineer, Automation Tester", 2],
  [52, "Python Programming & DSA for Interviews", "dev", "CS / IT students, freshers, coding beginners", "Beginner-Int", 10, "Python basics · Functions aur OOP · Arrays, strings, hashing · Recursion · Linked list, stack, queue · Trees aur graphs basics · Sorting, searching · 100 interview problems", "100 solved problems on GitHub + 2 mini projects", "Junior Developer; campus placement aur coding tests clear karna", 2],
  [53, "Salesforce Administrator Essentials", "emerging", "Freshers, commerce / MBA grads, CRM users", "Beginner", 6, "CRM concepts · Salesforce navigation · Objects, fields, relationships · Users, profiles, security · Flows (automation) · Reports aur dashboards · Admin exam prep", "Recruitment CRM org: custom objects, flow, dashboard", "Salesforce Admin, CRM Executive; Salesforce Admin cert prep", 3],
  [54, "BFSI Operations (Banking, KYC & Insurance)", "business", "Commerce aur any-degree freshers", "Beginner", 6, "Banking basics aur products · KYC aur AML · Loan processing aur credit basics · Payments (UPI, NEFT, cards) · Insurance basics aur claims · RBI / IRDAI compliance intro · Excel for operations", "KYC + loan file processing case (practice data) + ops report", "Banking Ops Executive, KYC / AML Analyst, Insurance Executive", 2],
  [55, "HR Recruitment & Talent Acquisition", "business", "Freshers (any degree, MBA-HR), career switchers", "Beginner", 5, "Recruitment lifecycle · JD samajhna aur Boolean search · Naukri aur LinkedIn sourcing · Screening calls · ATS aur submission tracker · Interview coordination · Offer aur joining · AI tools for HR", "Ek job ka full sourcing: 25 profiles, screening notes, submission tracker", "HR Recruiter, Talent Acquisition Executive, IT Recruiter", 2],
  [56, "Sales & Business Development (B2B / Inside Sales)", "business", "Freshers (any degree), sales switchers", "Beginner", 4, "Sales funnel · ICP aur lead research · Cold calling scripts · Cold email aur LinkedIn outreach · CRM use · Objection handling · Negotiation aur closing", "100-lead prospect list + outreach sequence + mock sales call", "BDE, Inside Sales Executive, SDR", 2],
  [57, "Customer Support & BPO Excellence", "business", "12th pass aur graduates, BPO / KPO aspirants", "Beginner", 3, "Customer service basics · Voice aur chat etiquette · Professional email writing · Ticketing tools (Freshdesk / Zendesk) · Difficult customers handle karna · KPIs (AHT, CSAT, FCR) · BPO interview aur voice test prep", "Mock call + chat + email assessment with scorecard", "Customer Support Executive, Process Associate (Voice / Non-voice)", 2],
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const COURSES: Course[] = rows.map(([num, title, category, audience, level, weeks, modules, capstone, outcome, phase]) => ({
  num, title, category, audience, level, weeks, capstone, outcome, phase,
  slug: slugify(title),
  modules: modules.split(" · "),
}));

export const getCourse = (slug: string) => COURSES.find((c) => c.slug === slug);
export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id)!;
export const byNum = (n: number) => COURSES.find((c) => c.num === n)!;

export interface CareerPath {
  slug: string;
  interest: string;
  name: string;
  courseNums: number[];
  roles: string;
}

export const CAREER_PATHS: CareerPath[] = [
  { slug: "data-analyst", interest: "Numbers, patterns, Excel", name: "Data Analyst", courseNums: [6, 8, 9, 10], roles: "Data Analyst, MIS Executive, BI Analyst" },
  { slug: "data-scientist-ai-engineer", interest: "Coding + maths", name: "Data Scientist / AI Engineer", courseNums: [7, 8, 1, 2], roles: "Junior Data Scientist, AI Developer" },
  { slug: "ai-automation-specialist", interest: "Tools, efficiency, no-code", name: "AI Automation Specialist", courseNums: [1, 4, 3, 5], roles: "Automation Consultant, AI Ops" },
  { slug: "cloud-devops-engineer", interest: "Servers, systems, infra", name: "Cloud / DevOps Engineer", courseNums: [15, 11, 14], roles: "Cloud Support, DevOps Engineer" },
  { slug: "cybersecurity-analyst", interest: "Hacking, puzzles, security", name: "Cybersecurity Analyst", courseNums: [15, 16, 18, 17], roles: "SOC Analyst, Security Analyst, VAPT" },
  { slug: "full-stack-developer", interest: "Websites, apps banana", name: "Full-Stack Developer", courseNums: [21, 22, 23], roles: "Web / App Developer" },
  { slug: "ui-ux-visual-designer", interest: "Design, aesthetics", name: "UI/UX + Visual Designer", courseNums: [37, 25, 39], roles: "UI/UX Designer, Graphic Designer" },
  { slug: "video-creator-editor", interest: "Video, storytelling", name: "Video Creator / Editor", courseNums: [38, 39, 31], roles: "Video Editor, Content Creator" },
  { slug: "digital-marketer", interest: "Marketing, social media", name: "Digital Marketer", courseNums: [26, 27, 28, 30], roles: "Digital Marketing Executive, Performance Marketer" },
  { slug: "content-copywriter", interest: "Writing", name: "Content & Copywriter", courseNums: [44, 27, 29], roles: "Content Writer, Copywriter" },
  { slug: "accounts-tax-executive", interest: "Accounts, commerce", name: "Accounts & Tax Executive", courseNums: [32, 33, 35], roles: "Accountant, GST Executive" },
  { slug: "financial-analyst", interest: "Finance, investing", name: "Financial Analyst", courseNums: [32, 34, 36], roles: "Financial Analyst, Equity Research Associate" },
  { slug: "freelancer-remote-pro", interest: "Ghar se kaam, independence", name: "Freelancer / Remote Pro", courseNums: [42, 45, 43], roles: "Freelancer, Virtual Assistant" },
  { slug: "project-operations-manager", interest: "Management, coordination", name: "Project / Operations Manager", courseNums: [46, 50, 49], roles: "Project Coordinator, Scrum Master, Ops Executive" },
  { slug: "software-tester", interest: "Detail, bugs dhoondhna", name: "Software Tester / QA", courseNums: [51, 8, 52], roles: "QA Engineer, Automation Tester" },
  { slug: "hr-recruiter", interest: "Logon se baat, hiring", name: "HR Recruiter", courseNums: [55, 45, 4], roles: "HR Recruiter, Talent Acquisition Executive" },
  { slug: "bfsi-operations", interest: "Banking, commerce", name: "BFSI Operations", courseNums: [54, 32, 33], roles: "Banking Ops Executive, KYC Analyst, Insurance Executive" },
  { slug: "sales-customer-success", interest: "Targets, customers, communication", name: "Sales & Customer Success", courseNums: [56, 57, 53], roles: "BDE, Inside Sales, Customer Support Executive" },
  { slug: "healthcare-it", interest: "Healthcare, biology background", name: "Healthcare IT", courseNums: [47, 48], roles: "Medical Coder, EHR Specialist" },
];

export const PHASE1_NUMS = [45, 4, 1, 6, 26, 42];
