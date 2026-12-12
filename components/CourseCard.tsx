/* eslint-disable @next/next/no-img-element -- tiny local tool logos need their natural, varied aspect ratios */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Course } from "@/content/types";

const courseDescriptions: Record<string, string> = {
  "digital-marketing": "Learn SEO, Google Ads, Meta Ads, content marketing, email marketing and analytics through real projects. Build a portfolio and prepare for entry-level marketing roles. Tools: Meta Ads, Google Ads, Google Analytics, Tag Manager and Mailchimp.",
  "artificial-intelligence-machine-learning": "In Eduwrap's AI and ML course in Zirakpur, you will learn prompt engineering, Python, machine learning, deep learning, generative AI and workflow automation. By the end, you will build real projects like chatbots, content generators and business automations.",
  "data-analytics": "Start a career in data with our data analytics course in Zirakpur. Learn Advanced Excel, SQL, Python, R, Power BI and Tableau on real datasets, and turn raw data into clear reports and better decisions. In 24 weeks you prepare for data analyst and MIS roles, finish with a capstone project and portfolio, and get mentor support at every step at Eduwrap.",
  "web-development": "Build fast, mobile-friendly websites and web apps with HTML, CSS, JavaScript, React, Node.js and MongoDB. Create a portfolio of working projects as you learn.",
  "app-development": "Design and build mobile apps for Android and iOS using Flutter, with Firebase Authentication for secure user login and registration, and Node.js and MongoDB for backend development. Learn to take an app from the initial idea to a fully working product.",
  "autocad-sketchup": "Create accurate 2D drawings in AutoCAD and 3D models in SketchUp. A good fit for architecture, interior design, civil and mechanical fields.",
  "cyber-security": "Cyber Security focuses on identifying security risks, preventing unauthorized access and protecting sensitive data. Learn common cyber threats, network security, ethical hacking fundamentals and security practices. In authorized labs, explore industry-relevant tools such as Kali Linux, Metasploit, Splunk, network scanners and web security testing utilities to understand security testing and threat detection.",
  "tally-accounting": "This course helps you understand everyday accounting and business records. Work in TallyPrime on the entries, taxes and reports businesses handle every day. Start with accounting fundamentals, then cover TallyPrime, GST, TDS, payroll and basic financial reporting. No accounting background is needed.",
  "basic-computer-course": "A beginner-friendly basic computer course in Zirakpur covering MS Word, Excel, PowerPoint, email, Google Forms and safe internet use. Ideal for students, job seekers and working adults.",
};

export function CourseCard({ course, promoteDigitalMarketingLink = false, promoteAiMlLink = false, showAiPoweredBadge = false, showHomeKeyPoints = false, showAiPlacementHighlights = false, heading, description }: { course: Course; promoteDigitalMarketingLink?: boolean; promoteAiMlLink?: boolean; showAiPoweredBadge?: boolean; showHomeKeyPoints?: boolean; showAiPlacementHighlights?: boolean; heading?: string; description?: ReactNode }) {
  const showBadge = showAiPoweredBadge || course.slug === "digital-marketing" || course.slug === "artificial-intelligence-machine-learning";
  return <article className="sticky-card">
    <div className="row">
      <div className="col-12 pt-2 col-md-4 mb-3">
        <Image src={course.image} alt={`${course.cardTitle} course`} className="rounded-3 course-image" width={824} height={832} sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="col-12 pt-2 col-md-8">
        <div className="d-flex align-items-center flex-wrap gap-2"><h3 className={`h5 fw-bold${showBadge ? " mb-0" : ""}`}>{heading || course.name}</h3>{showBadge && <Image className="ai-powered-course-badge" src="/assets/images/icons/AI.webp" alt="AI Powered" width={100} height={50} sizes="100px" />}</div>
        <p className="text-secondary">{description || (course.slug === "digital-marketing" && promoteDigitalMarketingLink ? <>Learn SEO, Google Ads, Meta Ads, content marketing, email marketing and analytics through live projects. This <Link className="digital-marketing-internal-link" href={`/courses/${course.slug}`}>digital marketing course in Zirakpur</Link> prepares you for roles in agencies, brands and freelancing. Tools: Meta Ads, Google Ads, Google Analytics, Tag Manager and Mailchimp.</> : course.slug === "artificial-intelligence-machine-learning" && promoteAiMlLink ? <>In our <Link className="digital-marketing-internal-link" href={`/courses/${course.slug}`}>AI and ML course in Zirakpur</Link>, learn prompt engineering, Python, machine learning, deep learning, generative AI and workflow automation. Build projects like chatbots, content generators and business automations.</> : courseDescriptions[course.slug] || course.overview)}</p>
        <div className="d-flex flex-wrap gap-2">
          <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-file-text-o text-dark" /> Real World Projects</span>
          {showHomeKeyPoints ? <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Placement Assistance</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-laptop text-dark" /> Practical Training</span>
          </> : course.slug === "digital-marketing" && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Job Assistance</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-laptop text-dark" /> Practical Training</span>
          </>}
          {!showHomeKeyPoints && course.slug === "artificial-intelligence-machine-learning" && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Placement Assistance</span>
          </>}
          {!showHomeKeyPoints && course.slug === "data-analytics" && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Placement Assistance</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-laptop text-dark" /> Practical Training</span>
          </>}
          {!showHomeKeyPoints && course.slug === "web-development" && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Placement Assistance</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-laptop text-dark" /> Real World Projects</span>
          </>}
          {!showHomeKeyPoints && course.slug === "tally-accounting" && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Job Assistance</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-laptop text-dark" /> Practical Training</span>
          </>}
          {showAiPlacementHighlights && <>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-magic text-dark" /> AI-Powered Curriculum</span>
            <span className="badge custom-badge mt-2 fs13 rounded-pill fw-normal"><i className="fa fa-briefcase text-dark" /> 100% Placement Assistance</span>
          </>}
        </div>
        <div className="header-container pt-2"><p className="fs13 pt-3">Covered Projects & Tools</p></div>
        <div className="d-flex align-items-center overflow-auto flex-nowrap logo-slider">
          {course.logos.map((logo) => <img key={logo} src={`/assets/images/logos/${logo}`} className="mx-3 logo-img" alt={`${course.cardTitle} tool`} loading="lazy" />)}
        </div>
        <div className="pt-4">
          <div className="card p-1 mt-2 rounded-4 shadow-sm"><div className="row g-0 text-start">
            <Info icon="calendar" label="Duration" value={course.duration} />
            <div className="col-md-1 d-none d-md-flex align-items-center justify-content-center"><div className="vr h-75" /></div>
            <Info icon="suitcase" label={course.slug === "artificial-intelligence-machine-learning" ? "Average salary" : "Level"} value={course.slug === "artificial-intelligence-machine-learning" ? course.outcome : course.outcome === "Beginner" ? "Beginner" : "Job-ready"} />
          </div></div>
          <div className="row pt-1">
            <div className="col-sm-6 pt-2"><Link href={`/courses/${course.slug}`} className="btn first-btn rounded-3 form-control mt-2 py-2">{course.slug === "artificial-intelligence-machine-learning" ? "Learn More" : "View Course Details"}</Link></div>
            <div className="col-sm-6 pt-2"><Link href={course.slug === "artificial-intelligence-machine-learning" ? `/courses/${course.slug}#course-curriculum` : "/contact"} className="btn btn-outline-dark rounded-3 form-control mt-2 py-2">{course.slug === "artificial-intelligence-machine-learning" ? "Download Curriculum" : "Request Curriculum"}</Link></div>
          </div>
        </div>
      </div>
    </div>
  </article>;
}

function Info({ icon, label, value }: { icon: string; label: string; value: string }) {
  return <div className="col-md-5 d-flex align-items-center p-1"><div className="me-4 rounded-circle bg-lght"><i className={`fa fa-${icon} fs-4 p-3`} /></div><div><div className="text-secondary small">{label}</div><div className="fw-bold fs-5">{value}</div></div></div>;
}
