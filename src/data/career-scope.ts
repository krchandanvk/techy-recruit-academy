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
};

export const careerScope = (num: number): CareerScope | undefined => CAREER_SCOPE[num];
