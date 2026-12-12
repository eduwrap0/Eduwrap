import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/content/types";

const categories: Record<string, string> = {
  "digital-marketing": "Marketing",
  "artificial-intelligence-machine-learning": "Artificial Intelligence",
  "data-analytics": "Data Science",
  "web-development": "Development",
  "app-development": "Mobile Apps",
  "autocad-sketchup": "Design",
  "cyber-security": "Security",
  "tally-accounting": "Accounting",
  "basic-computer-course": "Essentials",
};

const thirdFeature: Record<string, string> = {
  "digital-marketing": "Real World Case Studies",
  "data-analytics": "Real World Case Studies",
  "artificial-intelligence-machine-learning": "Build Real AI Solutions",
  "web-development": "MERN Stack Focus",
  "app-development": "Flutter and Native Focus",
  "autocad-sketchup": "Architectural Rendering",
  "cyber-security": "Ethical Hacking Lab",
  "tally-accounting": "GST Practical Training",
  "basic-computer-course": "Industry-Ready Skills",
};

const descriptions: Record<string, string> = {
  "digital-marketing": "Learn SEO, Google Ads, Meta Ads, content marketing, email marketing and analytics through live case studies. Prepare for digital marketing executive, SEO executive and freelance marketer roles.",
  "artificial-intelligence-machine-learning": "Build practical AI and machine learning skills through projects. Learn how smart systems work, train simple models, and use AI tools to automate everyday tasks.",
  "data-analytics": "Turn raw data into clear reports and better decisions. Work with Excel, SQL, Python and BI tools on real datasets to prepare for data analyst and MIS roles.",
  "web-development": "Build full-stack, mobile-friendly websites and web apps with React, Node.js, MongoDB and modern CSS. Finish with working portfolio projects for junior web developer roles.",
  "app-development": "Create Android and iOS mobile apps using Flutter, React Native and modern mobile tools. Take an app from first idea and design to a working product.",
  "autocad-sketchup": "Learn accurate 2D drafting in AutoCAD and 3D modelling in SketchUp. A good fit for architecture, interior design, civil and mechanical fields.",
  "cyber-security": "Learn how websites, networks and data are attacked and how to defend them. Practise ethical hacking, network defence and penetration testing in a safe lab.",
  "tally-accounting": "Learn day-to-day accounting with Tally Prime, GST, TDS, payroll and basic financial reports. Useful for accounts assistant, GST executive and office accountant roles.",
  "basic-computer-course": "A beginner-friendly course covering MS Word, Excel, PowerPoint, typing, email and safe internet use. Ideal for learners who want to feel confident on a computer.",
};

const tools: Record<string, string> = {
  "digital-marketing": "Google Ads, Meta Ads, Google Analytics, Google Tag Manager, Mailchimp",
  "artificial-intelligence-machine-learning": "scikit-learn, TensorFlow, GitHub, n8n, ChatGPT",
  "data-analytics": "Excel, SQL, Python, R, Power BI, Tableau",
  "web-development": "HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Next.js",
  "app-development": "Flutter, React Native, Android, iOS, Node.js, MongoDB",
  "autocad-sketchup": "AutoCAD, SketchUp, Revit, Shapr3D",
  "cyber-security": "Kali Linux, Metasploit, Splunk, Nagios",
  "tally-accounting": "Tally Prime, Zoho Books, Excel",
  "basic-computer-course": "MS Word, Excel, PowerPoint, Gmail, Google Drive, Google Forms",
};

const imageAlts: Record<string, string> = {
  "digital-marketing": "Digital marketing course in Zirakpur at Eduwrap",
  "artificial-intelligence-machine-learning": "AI and machine learning course in Zirakpur at Eduwrap",
  "data-analytics": "Data analytics course in Zirakpur at Eduwrap",
  "web-development": "Web development course in Zirakpur at Eduwrap",
  "app-development": "App development course in Zirakpur at Eduwrap",
  "autocad-sketchup": "AutoCAD and SketchUp course in Zirakpur at Eduwrap",
  "cyber-security": "Cyber security course in Zirakpur at Eduwrap",
  "tally-accounting": "Tally and accounting course in Zirakpur at Eduwrap",
  "basic-computer-course": "Basic computer course in Zirakpur at Eduwrap",
};

export function CourseGridCard({ course }: { course: Course }) {
  return <article className="course-card">
    <div className="course-card-img-wrapper">
      <Image src={course.image} className="course-card-img" alt={imageAlts[course.slug]} fill sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw" />
      <span className="course-category-badge">{categories[course.slug]}</span>
    </div>
    <div className="course-card-body">
      <h3 className="course-title">{course.slug === "digital-marketing" ? "Digital Marketing Course" : course.slug === "data-analytics" ? "Data Analytics Course" : course.slug === "artificial-intelligence-machine-learning" ? "AI & ML Course" : course.slug === "basic-computer-course" ? "Basic Computer Course" : course.name}</h3>
      <p className="course-desc">{descriptions[course.slug]}</p>
      <p className="course-tools"><strong>Tools:</strong> {tools[course.slug]}</p>
      <ul className="course-features">
        <li><i className="fa fa-check-circle" /> {thirdFeature[course.slug] || "Real World Case Studies"}</li>
      </ul>
      <div className="mt-auto">
        <div className="d-flex justify-content-between mb-3 border-top pt-3">
          <span className="duration-info"><i className="fa fa-calendar me-1" /> {course.duration.toLowerCase()}</span>
          {course.slug === "basic-computer-course" && <span className="duration-info">Beginner level</span>}
        </div>
        <Link href={`/courses/${course.slug}`} className="btn btn-view-course">{course.slug === "digital-marketing" ? "Digital Marketing Course" : course.slug === "data-analytics" ? "Data Analytics Course" : course.slug === "artificial-intelligence-machine-learning" ? "AI & ML Course" : course.slug === "basic-computer-course" ? "Basic Computer Course" : course.name}</Link>
      </div>
    </div>
  </article>;
}
