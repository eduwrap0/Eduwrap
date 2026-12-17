import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { CourseGridCard } from "@/components/CourseGridCard";
import { CourseFinder } from "@/components/CourseFinder";
import { CourseWhyEduwrap } from "@/components/CourseWhyEduwrap";
import { LeadForm } from "@/components/LeadForm";
import { Faq, type FaqItem } from "@/components/Faq";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { courses } from "@/content/courses";
import { pageMetadata } from "@/lib/metadata";
import { applySeoMetadata } from "@/lib/seo";
import { LearningCtaSection } from "@/components/LearningCtaSection";
import { site } from "@/content/site";
import { AdmissionProcess } from "@/components/AdmissionProcess";
import { EligibilitySection } from "@/components/EligibilitySection";

const title = "Computer Courses in Zirakpur Near Chandigarh | Eduwrap";
const description = "Join job-oriented computer courses in Zirakpur near Chandigarh. Computer classes in digital marketing, web, AI, Tally and more. Book a free demo.";
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url.replace(/\/+$/, "")}/` },
    { "@type": "ListItem", position: 2, name: "Courses" },
  ],
};
const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Computer Courses at Eduwrap",
  itemListElement: courses.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      name: course.cardTitle,
      description: course.description,
      url: `${site.url.replace(/\/+$/, "")}/courses/${course.slug}`,
    },
  })),
};
const defaultMetadata: Metadata = {
  ...pageMetadata(title, description, "/courses", [
    "computer courses in Zirakpur near Chandigarh", "job oriented courses in Zirakpur", "professional computer courses in Zirakpur", "computer classes in Zirakpur", "IT courses in Zirakpur near Chandigarh", "professional IT training in Zirakpur", "short term computer courses in Zirakpur", "computer training institute in Zirakpur", "best computer institute in Zirakpur",
  ]),
  robots: { index: true, follow: true },
};
export async function generateMetadata(): Promise<Metadata> { return applySeoMetadata("/courses", defaultMetadata); }

const courseFaqs: FaqItem[] = [
  { question: "Which computer course is right for me?", answer: "Pick a course based on your interests, current skills and career goals. If you are unsure, our team can look at your background and suggest a learning path during a free demo class." },
  { question: "Do I need any experience to join a computer course?", answer: "No. Our courses suit beginners as well as people who want to upskill. If a course needs any basics first, we explain them during counselling." },
  { question: "How long are the computer courses?", answer: "Most courses run for 24 weeks. The exact schedule can vary by course and batch, so ask our team for the next batch dates." },
  { question: "Will I work on real projects?", answer: "Yes. Every course includes assignments, industry-relevant tools and real-world projects, so you build a portfolio while you learn." },
  { question: "What support will I get from mentors?", answer: "Your mentor guides you through the course, explains difficult concepts, reviews your progress and helps with your projects." },
  { question: "Do you offer a computer course with job placement support?", answer: "Yes. We help with career guidance, resume building, interview preparation and finding suitable openings. Getting a job also depends on your skills and interview performance, so our focus is to help you become job-ready." },
  { question: "Where are the computer classes held?", answer: "Our computer institute is in Zirakpur, close to Chandigarh, Mohali and Panchkula. Visit us at 2nd Floor, SCO 4, Balaji Enclave, Patiala Road, Badal Colony, Utrathiya, Zirakpur, Punjab 140603." },
  { question: "What are the course fees and batch timings?", answer: "Fees and timings depend on the course and batch. Book a free demo class or call +91 7740009619, and our team will share current fees and the next batch dates." },
  { question: "Which is the best computer institute in Zirakpur?", answer: "The best institute is the one that fits your goals. Compare mentors, practical training, projects, certificates and job support, then attend a demo class before you decide. Eduwrap offers these at our computer training institute in Zirakpur near Chandigarh." },
];

export default function CoursesPage() {
  return <main className="courses-page">
    <Hero title="Job-Oriented Computer Courses in Zirakpur" text="Choose from nine professional computer courses at Eduwrap, a computer training institute in Zirakpur near Chandigarh. Simple lessons, hands-on practice and real projects help you build job-ready skills." showStats actions={[{ label: "Book Free Demo Class", href: "#course-enquiry" }, { label: "View All Courses", href: "/courses", secondary: true }]} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]} desktopImageAlt="Students attending computer classes at Eduwrap in Zirakpur" mobileImageAlt="Mentor helping a student during a computer course at Eduwrap" />
    <section className="container mt-4 pt-3 mb-5" aria-labelledby="course-list-title">
      <div className="text-center mb-5"><span className="programs-intro-label">Career-focused learning</span><h2 id="course-list-title" className="fw-bold">Professional Computer Courses in Zirakpur</h2><p className="text-secondary col-md-9 mx-auto">Our computer classes in Zirakpur cover digital skills, technology, design, accounts and computer basics. For IT courses near Chandigarh, start with Web Development, App Development, Data Analytics, AI or Cyber Security. Each 24-week (about six months) course includes a certificate and job support. Pick one below to explore.</p></div>
      <div className="row g-4">{courses.map((course) => <div className="col-lg-4 col-md-6" key={course.slug}><CourseGridCard course={course} /></div>)}</div>
    </section>
    <CourseFinder />
    <LeadForm sectionId="course-enquiry" coursesPage formTitle="Book a Free Demo Class" formSubtitle="Tell us which course you are interested in. Our team will contact you with course details, fees and batch timings." />
    <CourseWhyEduwrap />
    <EligibilitySection demoHref="#course-enquiry" />
    <AdmissionProcess demoHref="#course-enquiry" />
    <Faq items={courseFaqs} title="Frequently Asked Questions" intro="Quick answers about our computer courses in Zirakpur, projects and job support." />
    <FaqJsonLd items={courseFaqs} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema).replace(/</g, "\\u003c") }} />
    <LearningCtaSection
      title="Ready to Start Your Computer Course in Zirakpur?"
      description="You do not need to know everything before you begin. Choose one course, learn it well and keep moving forward with mentor support from a computer institute near Chandigarh."
      closing="Choose your course. Start learning. Build your future with Eduwrap."
      primaryLabel="Book Free Demo Class"
      primaryHref="#course-enquiry"
    />
  </main>;
}
