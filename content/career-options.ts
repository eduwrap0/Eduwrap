export interface CareerOptions {
  title: string;
  intro: string;
  roles: string[];
}

export const careerOptionsByCourse: Record<string, CareerOptions> = {
  "digital-marketing": {
    title: "Digital Marketing",
    intro: "Build a career in promoting brands online.",
    roles: ["Digital Marketing Executive", "SEO Specialist", "Social Media Manager", "Performance Marketer (Google and Meta Ads)", "Content Marketer", "Email Marketing Specialist", "Freelancer or Agency Owner"],
  },
  "artificial-intelligence-machine-learning": {
    title: "AI and Machine Learning",
    intro: "Prepare for roles in the fastest-growing area of technology.",
    roles: ["Machine Learning Engineer", "AI Engineer", "Data Scientist", "NLP Engineer", "Computer Vision Engineer", "AI Research Assistant", "Prompt Engineer"],
  },
  "data-analytics": {
    title: "Data Analytics",
    intro: "Turn data into decisions and into a career.",
    roles: ["Data Analyst", "Business Analyst", "MIS Executive", "Power BI or Tableau Developer", "Reporting Analyst", "Operations Analyst", "Market Research Analyst"],
  },
  "web-development": {
    title: "Web Development",
    intro: "Design and build websites and web apps.",
    roles: ["Front-End Developer", "Back-End Developer", "Full-Stack Developer", "WordPress Developer", "UI Developer", "Freelance Web Developer", "Web Designer"],
  },
  "app-development": {
    title: "App Development",
    intro: "Create mobile apps for Android and iOS.",
    roles: ["Android Developer", "iOS Developer", "Flutter or React Native Developer", "Mobile App Tester", "App UI Developer", "Freelance App Developer", "Startup Founder"],
  },
  "autocad-sketchup": {
    title: "AutoCAD and SketchUp",
    intro: "Learn the design and drafting skills used in construction and design.",
    roles: ["CAD Draftsman", "Architectural Designer", "Interior Designer", "3D Visualiser", "Civil or Mechanical Draftsman", "Estimator or Site Support Engineer", "Freelance Designer"],
  },
  "cyber-security": {
    title: "Cyber Security",
    intro: "Protect systems, networks and data from attacks.",
    roles: ["Cyber Security Analyst", "Ethical Hacker or Penetration Tester", "SOC Analyst", "Network Security Engineer", "Vulnerability Assessment Specialist", "Information Security Executive", "IT Auditor"],
  },
  "tally-accounting": {
    title: "Tally and Accounting",
    intro: "Get ready for accounts and finance jobs in any business.",
    roles: ["Accountant", "Tally Operator", "GST Executive", "Accounts Assistant", "Billing and Invoicing Executive", "Payroll Executive", "Taxation Assistant", "Own Accounting or Tax Practice"],
  },
  "basic-computer-course": {
    title: "Basic Computer Course",
    intro: "Start your career with core computer skills.",
    roles: ["Computer Operator", "Data Entry Operator", "Office Assistant", "Front Desk Executive", "Back Office Executive", "Receptionist", "Foundation for any advanced course"],
  },
};
