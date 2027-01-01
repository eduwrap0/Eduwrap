import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CourseCard } from "@/components/CourseCard";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { BatchImages, ImpactNumbers } from "@/components/SocialProof";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HomeCertificationSection } from "@/components/HomeCertificationSection";
import { CareerLearningSection } from "@/components/CareerLearningSection";
import { PracticalCoursesSection } from "@/components/PracticalCoursesSection";
import { AdmissionProcess } from "@/components/AdmissionProcess";
import { LearningCtaSection } from "@/components/LearningCtaSection";
import { EligibilitySection } from "@/components/EligibilitySection";
import { HomeGoogleReviews } from "@/components/HomeGoogleReviews";
import { BlogSection } from "@/components/blog/BlogSection";
import { courses } from "@/content/courses";
import { homeFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";
import { applySeoMetadata } from "@/lib/seo";
import { getFeaturedPublishedBlogs } from "@/lib/blogs";
import { getPublicGalleryImages } from "@/lib/gallery";
import { getPublicVideoTestimonials } from "@/lib/video-testimonials";
import type { BlogPostRecord } from "@/types/blog";
import type { GalleryImageRecord } from "@/types/gallery";
import type { VideoTestimonialRecord } from "@/types/video-testimonial";

const defaultMetadata: Metadata = pageMetadata(
  "Eduwrap Computer Training Institute | Zirakpur",
  "Join Eduwrap, an ISO 9001:2015 certified computer institute in Zirakpur near Chandigarh. Learn from Google Certified faculty through practical training, live projects and career-focused courses.",
  "/",
  ["computer courses in Zirakpur","computer institute near me","computer institute in Zirakpur", "computer center in Zirakpur", "computer classes near Chandigarh", "job-oriented course in Zirakpur", "computer course with job placement"]
);
export async function generateMetadata(): Promise<Metadata> { return applySeoMetadata("/", defaultMetadata); }

export const revalidate = 300;

const homeCourseHeadings: Record<string, string> = {
  "web-development": "Web Development Course",
  "autocad-sketchup": "AutoCAD and SketchUp Course",
  "cyber-security": "Cyber Security Course",
  "app-development": "App Development Course",
  "digital-marketing": "Digital Marketing Course",
  "artificial-intelligence-machine-learning": "Artificial Intelligence and Machine Learning Course",
  "data-analytics": "Data Analytics Course",
  "tally-accounting": "Tally and Accounting Course",
  "basic-computer-course": "Basic Computer Course",
};

function getHomeCourseDescription(course: (typeof courses)[number]) {
  switch (course.slug) {
    case "digital-marketing":
      return <>Learn SEO, Google Ads, Meta Ads, content marketing, email marketing and analytics with live projects. This <Link className="digital-marketing-internal-link" href={`/courses/${course.slug}`}>digital marketing course in Zirakpur</Link> prepares you for agency, brand and freelancing roles. Tools: Meta Ads, Google Ads, Google Analytics, Tag Manager and Mailchimp.</>;
    case "data-analytics":
      return <>Start a career in data with our <Link className="digital-marketing-internal-link" href={`/courses/${course.slug}`}>data analytics course in Zirakpur</Link> at Eduwrap, with mentor support. Learn Advanced Excel, SQL, Python, R, Power BI and Tableau on real datasets to build clear reports. In 24 weeks, prepare for data analyst and MIS roles with a capstone project and portfolio.</>;
    case "basic-computer-course":
      return <>Build everyday digital skills with our <Link className="digital-marketing-internal-link" href={`/courses/${course.slug}`}>basic computer course in Zirakpur</Link>. Learn MS Word, Excel, PowerPoint, email, Google Forms and safe internet use with practical guidance.</>;
    case "web-development":
      return "Join our web development course in Zirakpur and learn to build fast, mobile-friendly websites and web apps with HTML, CSS, JavaScript, React, Node.js and MongoDB. Create a portfolio of working projects as you learn.";
    case "autocad-sketchup":
      return "Eduwrap's AutoCAD and SketchUp course turns your ideas into accurate 2D drawings and 3D models. AutoCAD handles technical drafting, such as plans, elevations and dimensioned drawings. SketchUp builds 3D designs, often from 2D plans, so you can present your work clearly.";
    case "cyber-security":
      return "Cyber Security covers identifying risks, preventing unauthorized access and protecting sensitive data. Learn common cyber threats, network security, ethical hacking fundamentals and security practices. Explore Kali Linux, Metasploit, Splunk, network scanners and web testing tools in authorized labs.";
    case "tally-accounting":
      return "Understand everyday accounting and business records, with no accounting background needed. Work in TallyPrime on the entries, taxes and reports that businesses handle every day. Start with accounting fundamentals, then learn GST, TDS, payroll and basic financial reporting.";
    default:
      return undefined;
  }
}

export default async function HomePage() {
  let featuredBlogs: BlogPostRecord[] = [];
  let galleryImages: GalleryImageRecord[] = [];
  let videoTestimonials: VideoTestimonialRecord[] = [];
  try { [featuredBlogs, galleryImages, videoTestimonials] = await Promise.all([getFeaturedPublishedBlogs(3), getPublicGalleryImages(), getPublicVideoTestimonials()]); } catch { /* Keep the public homepage available if optional database content is unavailable. */ }
  return <main>
    <Hero
      home
      title="Computer Institute in Zirakpur for Job-Ready Skills"
      text={<><strong>Learn practical skills</strong> and <strong>Get ready for your next job.</strong></>}
      supportingText="Eduwrap is a computer institute in Zirakpur, close to Chandigarh and Mohali, where students and working professionals learn practical computer skills step by step."
    />
    <BatchImages images={galleryImages} title="Classroom Moments At Eduwrap" description="At Eduwrap, a computer center in Zirakpur, every class is practical and mentor-guided. See real batches learning digital marketing, data analytics, AI, machine learning, web development and other computer skills." />
    <section id="explore-programs" className="programs-intro-section">
      <div className="container">
        <div className="programs-intro text-center">
          <span className="programs-intro-label">Career-focused learning</span>
          <h2 className="fw-bold">Job-Oriented Computer Courses in Zirakpur</h2>
          <p>Looking for computer classes in Zirakpur that lead somewhere? Every Eduwrap course offers clear lessons, hands-on practice and project work, so you truly understand each skill. Get a course certificate for your resume and interview preparation support.</p>
        </div>
      </div>
    </section>
    <section className="container sticky-section">{courses.map((course) => <CourseCard
      course={course}
      promoteDigitalMarketingLink
      promoteAiMlLink
      showAiPoweredBadge
      showHomeKeyPoints
      heading={homeCourseHeadings[course.slug]}
      description={getHomeCourseDescription(course)}
      key={course.slug}
    />)}</section>
    <ImpactNumbers description="Every number here reflects students who chose Eduwrap, our computer center in Zirakpur. For 8+ years, we've built IT, marketing, data, design and accounts skills for students and professionals." />
    <LeadForm sectionId="home-demo" />
    {videoTestimonials.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": videoTestimonials.map((video) => ({
        "@type": "VideoObject",
        name: `${video.studentName}'s student story | Eduwrap`,
        description: video.videoAltText,
        ...(video.thumbnailUrl ? { thumbnailUrl: video.thumbnailUrl } : {}),
        uploadDate: video.uploadDate,
        contentUrl: video.videoUrl,
      })),
    }).replace(/</g, "\\u003c") }} />}
    <VideoTestimonials testimonials={videoTestimonials} />
    <HomeGoogleReviews />
    <PracticalCoursesSection />
    <WhyChooseUs content={{ title: "Why Choose Eduwrap as Your Computer Institute?", intro: "A good course gives you more than lessons. You need someone to guide you, time to practise and a chance to use what you learn. At Eduwrap we focus on all three.", reasons: [ { icon: "users", title: "Learn from experienced mentors", text: "Our trainers explain each topic in plain words. Ask questions, clear doubts and learn at a pace that builds confidence." }, { icon: "life-ring", title: "Practise in every class", text: "You learn more when you use your skills. Our practical skill courses include tasks and exercises that help you apply what you've learned." }, { icon: "laptop", title: "Build projects you can show", text: "Real projects give you work for your portfolio and show employers what you can do." }, { icon: "comments", title: "Get ready for your first job", text: "Resume help, interview practice and career guidance prepare you for your next step." } ] }} />
    <EligibilitySection />
    <AdmissionProcess />
    <HomeCertificationSection />
    <CareerLearningSection />
    <Faq items={homeFaqs} title="Frequently Asked Questions" />
    <FaqJsonLd items={homeFaqs} />
    <BlogSection title="Featured insights" intro="Explore practical guides selected by our mentors to help you learn and grow." blogs={featuredBlogs} />
    <LearningCtaSection />
  </main>;
}

