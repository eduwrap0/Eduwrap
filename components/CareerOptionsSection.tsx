import { careerOptionsByCourse } from "@/content/career-options";
import { site } from "@/content/site";

const roleIcons: Record<string, string> = {
  "Digital Marketing Executive": "📣", "SEO Specialist": "🔍", "Social Media Manager": "📱", "Performance Marketer (Google and Meta Ads)": "🎯", "Content Marketer": "✍️", "Email Marketing Specialist": "📧", "Freelancer or Agency Owner": "🧑‍💻",
  "Machine Learning Engineer": "🤖", "AI Engineer": "🧠", "Data Scientist": "📊", "NLP Engineer": "💬", "Computer Vision Engineer": "👁️", "AI Research Assistant": "🔬", "Prompt Engineer": "⌨️",
  "Data Analyst": "📈", "Business Analyst": "💼", "MIS Executive": "📁", "Power BI or Tableau Developer": "📉", "Reporting Analyst": "📋", "Operations Analyst": "⚙️", "Market Research Analyst": "🔍",
  "Front-End Developer": "🎨", "Back-End Developer": "💻", "Full-Stack Developer": "🧩", "WordPress Developer": "📰", "UI Developer": "🖌️", "Freelance Web Developer": "🧑‍💻", "Web Designer": "🌐",
  "Android Developer": "🤖", "iOS Developer": "🍎", "Flutter or React Native Developer": "📱", "Mobile App Tester": "🧪", "App UI Developer": "🖼️", "Freelance App Developer": "🧑‍💻", "Startup Founder": "🚀",
  "CAD Draftsman": "📐", "Architectural Designer": "🏛️", "Interior Designer": "🛋️", "3D Visualiser": "🧊", "Civil or Mechanical Draftsman": "🏗️", "Estimator or Site Support Engineer": "📏", "Freelance Designer": "🧑‍🎨",
  "Cyber Security Analyst": "🛡️", "Ethical Hacker or Penetration Tester": "🕵️", "SOC Analyst": "🖥️", "Network Security Engineer": "🌐", "Vulnerability Assessment Specialist": "🔐", "Information Security Executive": "📑", "IT Auditor": "✅",
  "Accountant": "🧮", "Tally Operator": "💻", "GST Executive": "🧾", "Accounts Assistant": "📒", "Billing and Invoicing Executive": "💳", "Payroll Executive": "👥", "Taxation Assistant": "📑", "Own Accounting or Tax Practice": "🏢",
  "Computer Operator": "⌨️", "Data Entry Operator": "🗃️", "Office Assistant": "🗂️", "Front Desk Executive": "🔔", "Back Office Executive": "🏢", "Receptionist": "☎️", "Foundation for any advanced course": "🎓",
};

export function CareerOptionsSection({ courseSlug }: { courseSlug: string }) {
  const careerOptions = careerOptionsByCourse[courseSlug];
  if (!careerOptions) return null;

  return (
    <section className="career-options-section" aria-labelledby="career-options-title">
      <div className="container">
        <div className="career-options-heading why-choose-us-heading text-center">
          <span className="why-choose-us-label">Career Options</span>
          <h2 id="career-options-title" className="fw-bold">Career Options After <span>{careerOptions.title}</span></h2>
          <p className="why-choose-us-intro">{careerOptions.intro}</p>
        </div>
        <ul className="career-options-list">
          {careerOptions.roles.map((role) => (
            <li key={role}>
              <span className="career-options-icon" aria-hidden="true">{roleIcons[role] || "✨"}</span>
              <span>{role}</span>
            </li>
          ))}
        </ul>
        <div className="career-options-actions">
          <a href={site.phoneHref}>Call Now to Enrol</a>
        </div>
      </div>
    </section>
  );
}
