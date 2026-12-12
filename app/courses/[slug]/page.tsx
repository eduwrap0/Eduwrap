import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { CourseCard } from "@/components/CourseCard";
import { CourseCurriculum } from "@/components/CourseCurriculum";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { BatchImages, ImpactNumbers } from "@/components/SocialProof";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { courseBySlug, courses } from "@/content/courses";
import { getCourseFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { applySeoMetadata } from "@/lib/seo";
import { BlogSection } from "@/components/blog/BlogSection";
import { LearningCtaSection } from "@/components/LearningCtaSection";
import { connectMongoDB } from "@/lib/mongodb";
import { ensureBlogCourses, getCoursePublishedBlogs } from "@/lib/blogs";
import { getPublicGalleryImages } from "@/lib/gallery";
import type { BlogPostRecord } from "@/types/blog";
import type { GalleryImageRecord } from "@/types/gallery";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) return {};
  const defaults = pageMetadata(course.title, course.description, `/courses/${slug}`, course.keywords);
  if (course.slug === "web-development") {
    const image = `${site.url}/assets/images/web-development.webp`;
    defaults.openGraph = { ...defaults.openGraph, title: "Web Development Course in Zirakpur | Full Stack Training – Eduwrap", description: "Learn full stack web development in Zirakpur with live projects, expert mentors, certificate and placement assistance.", images: [image] };
    defaults.twitter = { ...defaults.twitter, title: "Web Development Course in Zirakpur | Eduwrap", description: "Full stack web development training near Chandigarh: HTML, CSS, JavaScript, React, Node.js, MongoDB. Book a free demo.", images: [image] };
  }
  if (course.slug === "app-development") {
    const image = `${site.url}/assets/images/App-development.webp`;
    defaults.openGraph = { ...defaults.openGraph, title: "App Development Course in Zirakpur | Flutter, Android & iOS – Eduwrap", description: "Learn mobile app development in Zirakpur with live projects, expert mentors, certificate and placement assistance.", images: [image] };
    defaults.twitter = { ...defaults.twitter, title: "Mobile App Development Course in Zirakpur | Eduwrap", description: "Flutter, Android and iOS app development training near Chandigarh. Build real apps and publish them. Book a free demo.", images: [image] };
  }
  if (course.slug === "autocad-sketchup") {
    defaults.openGraph = { ...defaults.openGraph, title: "AutoCAD & SketchUp Training in Zirakpur | Eduwrap", description: "Learn AutoCAD drafting, SketchUp 3D modelling and V-Ray rendering from experienced trainers in Zirakpur, near Chandigarh." };
    defaults.twitter = { ...defaults.twitter, title: "AutoCAD & SketchUp Training in Zirakpur | Eduwrap", description: "Learn AutoCAD drafting, SketchUp 3D modelling and V-Ray rendering from experienced trainers in Zirakpur, near Chandigarh." };
  }
  if (course.slug === "cyber-security") {
    const image = `${site.url}/assets/images/Cyber-Security-course.webp`;
    const title = "Cyber Security Course in Zirakpur | Eduwrap Institute";
    const description = "Learn ethical hacking, network defence, penetration testing and web security through authorized practical labs at Eduwrap near Chandigarh. Book a demo.";
    defaults.openGraph = { ...defaults.openGraph, type: "website", title, description, url: `${site.url}/courses/cyber-security`, images: [{ url: image, alt: "Cyber security class at Eduwrap Computer Training Institute, Zirakpur" }] };
    defaults.twitter = { ...defaults.twitter, card: "summary_large_image", title, description, images: [image], site: "@eduwrap1", creator: "@eduwrap1" };
  }
  if (course.slug === "tally-accounting") {
    const image = `${site.url}/assets/images/Tally-and-Accounting-Course.webp`;
    const title = "Tally and Accounting Course in Zirakpur | Eduwrap Institute";
    const description = "Learn TallyPrime, GST, TDS, payroll and everyday accounting through practical training at Eduwrap, Zirakpur. Book a demo.";
    defaults.openGraph = { ...defaults.openGraph, type: "website", title, description, url: `${site.url}/courses/tally-accounting`, images: [{ url: image, alt: "Tally and accounting class at Eduwrap Computer Training Institute, Zirakpur" }] };
    defaults.twitter = { ...defaults.twitter, card: "summary_large_image", title, description, images: [image], site: "@eduwrap1", creator: "@eduwrap1" };
  }
  if (course.slug === "basic-computer-course") {
    const image = `${site.url}/assets/images/basic-computer-course.webp`;
    const title = "Basic Computer Course in Zirakpur | Eduwrap Institute";
    const description = "Join Eduwrap's basic computer course in Zirakpur near Chandigarh. Learn MS Office, typing, email and internet skills from scratch. Book a demo.";
    defaults.openGraph = { ...defaults.openGraph, type: "website", title, description, url: `${site.url}/courses/basic-computer-course`, images: [{ url: image, alt: "Basic computer class at Eduwrap Computer Training Institute, Zirakpur" }] };
    defaults.twitter = { ...defaults.twitter, card: "summary_large_image", title, description, images: [image], site: "@eduwrap1", creator: "@eduwrap1" };
  }
  const metadata = await applySeoMetadata(`/courses/${slug}`, {
    ...defaults,
    robots: { index: true, follow: true },
  });
  return course.slug === "tally-accounting" ? {
    ...metadata,
    openGraph: { ...metadata.openGraph, title: "Tally and Accounting Course in Zirakpur | Eduwrap Institute", description: "Learn TallyPrime, GST, TDS, payroll and everyday accounting through practical training at Eduwrap, Zirakpur.", url: `${site.url}/courses/tally-accounting`, images: [{ url: `${site.url}/assets/images/Tally-and-Accounting-Course.webp`, alt: "Tally and accounting class at Eduwrap Computer Training Institute, Zirakpur" }] },
    twitter: { ...metadata.twitter, card: "summary_large_image", title: "Tally and Accounting Course in Zirakpur | Eduwrap Institute", description: "Learn TallyPrime, GST, TDS and payroll with practical training at Eduwrap, Zirakpur near Chandigarh. Book a demo session.", images: [`${site.url}/assets/images/Tally-and-Accounting-Course.webp`], site: "@eduwrap1", creator: "@eduwrap1" },
  } : course.slug === "cyber-security" ? {
    ...metadata,
    openGraph: { ...metadata.openGraph, title: "Cyber Security Course in Zirakpur | Eduwrap Institute", description: "Learn ethical hacking, network defence, penetration testing and web security through authorized practical labs at Eduwrap near Chandigarh. Book a demo.", url: `${site.url}/courses/cyber-security`, images: [{ url: `${site.url}/assets/images/Cyber-Security-course.webp`, alt: "Cyber security class at Eduwrap Computer Training Institute, Zirakpur" }] },
    twitter: { ...metadata.twitter, card: "summary_large_image", title: "Cyber Security Course in Zirakpur | Eduwrap Institute", description: "Learn ethical hacking, penetration testing and web security in practical labs at Eduwrap near Chandigarh. Book a demo.", images: [`${site.url}/assets/images/Cyber-Security-course.webp`], site: "@eduwrap1", creator: "@eduwrap1" },
  } : course.slug === "autocad-sketchup" ? {
    ...metadata,
    openGraph: { ...metadata.openGraph, title: "AutoCAD & SketchUp Training in Zirakpur | Eduwrap", description: "Learn AutoCAD drafting, SketchUp 3D modelling and V-Ray rendering from experienced trainers in Zirakpur, near Chandigarh." },
    twitter: { ...metadata.twitter, title: "AutoCAD & SketchUp Training in Zirakpur | Eduwrap", description: "Learn AutoCAD drafting, SketchUp 3D modelling and V-Ray rendering from experienced trainers in Zirakpur, near Chandigarh." },
  } : course.slug === "web-development" ? {
    ...metadata,
    twitter: { ...metadata.twitter, title: "Web Development Course in Zirakpur | Eduwrap", description: "Full stack web development training near Chandigarh: HTML, CSS, JavaScript, React, Node.js, MongoDB. Book a free demo.", images: [`${site.url}/assets/images/web-development.webp`] },
  } : course.slug === "app-development" ? {
    ...metadata,
    twitter: { ...metadata.twitter, title: "Mobile App Development Course in Zirakpur | Eduwrap", description: "Flutter, Android and iOS app development training near Chandigarh. Build real apps and publish them. Book a free demo.", images: [`${site.url}/assets/images/App-development.webp`] },
  } : metadata;
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) notFound();
  const isDigitalMarketing = course.slug === "digital-marketing";
  const isAiMl = course.slug === "artificial-intelligence-machine-learning";
  const isDataAnalytics = course.slug === "data-analytics";
  const isWebDev = course.slug === "web-development";
  const isAppDev = course.slug === "app-development";
  const isAutoCadSketchUp = course.slug === "autocad-sketchup";
  const isCyberSecurity = course.slug === "cyber-security";
  const isTallyAccounting = course.slug === "tally-accounting";
  const isBasicComputer = course.slug === "basic-computer-course";
  let relatedBlogs: BlogPostRecord[] = [];
  let galleryImages: GalleryImageRecord[] = [];
  try { await connectMongoDB(); await ensureBlogCourses(); [relatedBlogs, galleryImages] = await Promise.all([getCoursePublishedBlogs(course.slug, 3), getPublicGalleryImages()]); } catch { /* Preserve the existing course page when optional feeds are unavailable. */ }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: { "@type": "EducationalOrganization", name: site.name, sameAs: site.url },
    url: `${site.url}/courses/${course.slug}`,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: ["onsite", "online"], courseWorkload: course.duration },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Courses", item: `${site.url}/courses` },
      { "@type": "ListItem", position: 3, name: course.cardTitle, item: `${site.url}/courses/${course.slug}` },
    ],
  };

  return <main className={`course-detail-page${isAutoCadSketchUp ? " autocad-sketchup-course-page" : ""}`}>
    <Hero
      title={isWebDev ? "Web Development Course in Zirakpur" : isAppDev ? "App Development Course in Zirakpur" : isAutoCadSketchUp ? "AutoCAD and SketchUp Course in Zirakpur" : isCyberSecurity ? "Cyber Security Course in Zirakpur" : isTallyAccounting ? "Tally and Accounting Course in Zirakpur" : course.name}
      text={course.heroText}
      showStats
      supportingText={isDigitalMarketing ? "24 weeks of training | 20 modules | Beginner friendly" : undefined}
      actions={[{ label: "Book Free Demo Class", href: "#course-enquiry" }, { label: "View All Courses", href: "/courses", secondary: true }]}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: course.cardTitle }]}
      desktopImageAlt={isAiMl ? "Students learning artificial intelligence and machine learning at Eduwrap in Zirakpur" : isDigitalMarketing ? "Students learning digital marketing at Eduwrap institute in Zirakpur" : isAutoCadSketchUp ? "AutoCAD and SketchUp training classroom in Zirakpur" : undefined}
      mobileImageAlt={isAiMl ? "Students learning artificial intelligence and machine learning at Eduwrap in Zirakpur" : isDigitalMarketing ? "Students learning digital marketing at Eduwrap institute in Zirakpur" : isAutoCadSketchUp ? "Students learning 3D modelling at Eduwrap institute" : undefined}
    />
    <section id="explore-programs" className="container mb-4">
      <div className="text-center">
        {isAiMl || isAutoCadSketchUp ? <>
          {isAiMl ? <><h3 className="h5 fw-bold mt-4">Course Overview</h3><p className="text-secondary col-md-8 mx-auto"><strong>Looking for an AI course in Zirakpur near Chandigarh?</strong> Eduwrap's AI and ML program builds job-ready skills. Learn how AI works and build real projects like chatbots, content generators and business automations. Our AI training in Zirakpur is hands-on and mentor-led, so you are ready for work.</p></> : <><h2 className="fw-bold">Course Overview</h2><p className="text-secondary col-md-8 mx-auto"><strong>{course.overviewLead}</strong> {course.overview}</p></>}
        </> : <>
          <h2 className="fw-bold">{isTallyAccounting ? "Course overview" : "Course Overview"}</h2>
          <p className="text-secondary col-md-8 mx-auto">{isWebDev ? "You do not need any coding background. Our mentors explain each topic in simple language, and you practise it right away in class. By the end of the 24 weeks you will have built, deployed and presented real projects that prove your skills to employers." : isDigitalMarketing || isDataAnalytics || isAppDev || isCyberSecurity || isTallyAccounting || isBasicComputer ? course.overview : "Everything you need to know about this program."}</p>
        </>}
      </div>
    </section>
    <section className="container sticky-section"><CourseCard
      course={course}
      showHomeKeyPoints={isAppDev || isBasicComputer}
      showAiPlacementHighlights={isAutoCadSketchUp || isCyberSecurity}
      heading={isDigitalMarketing ? "Digital Marketing Course" : isAiMl ? "Artificial Intelligence and Machine Learning Course" : isDataAnalytics ? "Data Analytics Course" : isWebDev ? "Website Development Course" : isAppDev ? "Mobile App Development Course" : isAutoCadSketchUp ? "AutoCAD and SketchUp Training" : isCyberSecurity ? "Cyber Security Training" : isTallyAccounting ? "Tally and Accounting Training" : undefined}
      description={isDigitalMarketing ? "Learn SEO, Google Ads, Meta Ads, content marketing, email marketing and analytics through real projects. Build a portfolio and prepare for entry-level marketing roles. Tools: Meta Ads, Google Ads, Google Analytics, Tag Manager and Mailchimp." : isAiMl ? "In Eduwrap's AI and ML course in Zirakpur, you will learn prompt engineering, Python, machine learning, deep learning, generative AI and workflow automation. By the end, you will build real projects like chatbots, content generators and business automations." : isDataAnalytics ? "Start a career in data with our data analytics course in Zirakpur, with mentor support at every step. Learn Advanced Excel, SQL, Python, R, Power BI and Tableau on real datasets to make clear reports. In 24 weeks, prepare for data analyst and MIS roles and finish with a capstone project and portfolio." : isWebDev ? "Every business needs a website, and every website needs a skilled developer. Our website development course turns your idea into a fast, responsive and secure web application. Start with HTML, CSS and JavaScript, then learn React, Node.js, Express and MongoDB." : isAppDev ? "Our mentors explain every topic in simple language with hands-on classroom practice. In 24 weeks, you will learn Flutter app development and build working mobile apps that you can showcase to employers or clients." : isCyberSecurity ? "Cyber Security covers identifying risks, preventing unauthorized access and protecting sensitive data. Learn common cyber threats, network security, ethical hacking fundamentals and security practices. Explore Kali Linux, Metasploit, Splunk, network scanners and web testing tools in authorized labs." : isAutoCadSketchUp ? "Our AutoCAD and SketchUp classes in Zirakpur suit students, professionals and anyone wanting a practical design skill. The program covers AutoCAD 2D and 3D, with Mechanical, Civil and Architectural AutoCAD tracks. It also includes SketchUp for interior design." : isTallyAccounting ? "This course helps you understand everyday accounting and business records. Work in TallyPrime on the entries, taxes and reports businesses handle every day. Start with accounting fundamentals, then cover GST, TDS, payroll and basic financial reporting." : undefined}
    /></section>
    <CourseCurriculum
      modules={course.modules}
      title={isDigitalMarketing ? "Digital Marketing Course Curriculum" : isAiMl ? "AI/ML Course Curriculum" : isDataAnalytics ? "Course Curriculum" : isWebDev ? "Full Stack Web Development Course Curriculum" : isAppDev ? "Course Curriculum" : isAutoCadSketchUp ? "Course Curriculum" : isCyberSecurity ? "Cyber Security Course Curriculum" : isTallyAccounting ? "Tally and Accounting Course Curriculum" : isBasicComputer ? "Course Curriculum" : undefined}
      intro={isDigitalMarketing ? "Our digital marketing training in Zirakpur follows 20 clear modules, from the basics to a final client-style project. Each module combines short lessons with practice tasks. Here is what you will learn in each one." : isAiMl ? "Our AI ML training moves step by step, from basics to real-world projects and career preparation." : isDataAnalytics ? "A step-by-step plan, from your first spreadsheet to your final project." : isWebDev ? "A step-by-step plan that takes you from your first web page to a deployed full stack application." : isAppDev ? "A step-by-step plan that takes you from your first app screen to an app published on the store." : isAutoCadSketchUp ? "A clear 8-module path, from your first drawing to a finished design portfolio." : isCyberSecurity ? "What you will learn, from networking basics to security operations." : isTallyAccounting ? "What you will learn, from accounting basics to financial statements." : isBasicComputer ? "What you will learn, from computer basics to presentations." : undefined}
    />
    <BatchImages
      images={galleryImages}
      title={isDigitalMarketing ? "Inside Our Digital Marketing Classes" : isAiMl ? "Inside Our AI/ML Classes" : isDataAnalytics ? "Inside Our Data Analytics Classes" : isWebDev ? "Inside Our Web Development Classes" : isAppDev ? "Inside our App Development Classes" : isAutoCadSketchUp ? "Inside Our AutoCAD & SketchUp Classes" : isCyberSecurity ? "Inside our Cyber Security Classes" : isBasicComputer ? "Inside our Basic Computer Classes" : isTallyAccounting ? "A Look at Our Accounting Training" : undefined}
      description={isCyberSecurity || isTallyAccounting || isBasicComputer ? "These photos show classroom moments from batches at Eduwrap Computer Training Institute in Zirakpur, across several of our courses. They give you a sense of the learning environment before you visit or book a demo session." : isDigitalMarketing ? "See our students at work during digital marketing classes at Eduwrap. Every batch practises on real tools and learns with a mentor beside them." : isDataAnalytics ? "See how our students learn data analytics in the classroom. Each batch works on SQL queries, Python programming and Power BI dashboards with a mentor beside them." : isAiMl ? "See how students learn AI and machine learning at Eduwrap, Zirakpur: hands-on practice, real projects and a mentor guiding every class." : isWebDev ? "See students learning, coding and building projects at Eduwrap. Our classes focus on hands-on practice so every learner gains real confidence." : isAppDev ? "Look inside our App Development classes at Eduwrap, where students turn ideas into real mobile applications. With live coding and hands-on projects, mentors guide you to design and build apps using Flutter." : isAutoCadSketchUp ? "Look inside our classrooms at Eduwrap, an AutoCAD and SketchUp training institute in Zirakpur. Real batches, from beginners to professionals, draw, model and render hands-on with a trainer guiding each step." : undefined}
    />
    <ImpactNumbers
      eyebrow={isAutoCadSketchUp ? "Our Impact Numbers" : undefined}
      title={isAiMl || isWebDev || isAppDev || isCyberSecurity || isBasicComputer ? "Trusted by 1200+ Students" : isAutoCadSketchUp ? "Trusted by 1200+ Students" : undefined}
      description={isCyberSecurity ? "Each number below is a student who chose to learn at Eduwrap. For more than 8 years, our computer center in Zirakpur has helped students and working professionals build practical skills in technology, marketing, data, design, accounts and everyday computing." : isDigitalMarketing ? "Every number represents a student who chose to learn with us. For more than 8 years, Eduwrap has helped students and working professionals build practical digital marketing skills in Zirakpur." : isDataAnalytics ? "Every number here represents a student who chose to learn and grow with Eduwrap. Across our courses, including Data Analytics, learners build practical skills through hands-on training in Zirakpur." : isAiMl ? "Every number below is a student who chose to learn AI and machine learning at Eduwrap, Zirakpur. We help students and working professionals build practical AI skills through real projects and mentor support." : isWebDev ? "Step inside Eduwrap, a computer training institute in Zirakpur where every class is built around practice. See real batches of web development and other IT courses learning with a mentor beside them." : isAppDev ? "Every number here represents a student who chose to learn and grow with Eduwrap. Across our courses, including App Development, learners build practical skills through hands-on training in Zirakpur." : isAutoCadSketchUp ? "Every number represents a student who chose to learn with us. For more than 8 years, Eduwrap has helped students and working professionals build practical AutoCAD and SketchUp skills in Zirakpur." : undefined}
    />
    <LeadForm
      sectionId="course-enquiry"
      formTitle={isAutoCadSketchUp ? "Book a Free AutoCAD & SketchUp Demo Class." : isAiMl ? "Book a Free AI & ML Demo Class" : isBasicComputer ? "Book a Free Computer Course Demo Class" : `Book a Free ${course.cardTitle} Demo Class`}
      formSubtitle={isWebDev ? "Tell us about your goals and get a free career roadmap for web development." : isAppDev ? "Tell us about your goals and get a free career roadmap for app development." : isAutoCadSketchUp ? "Fill out the form for a free career roadmap." : `Tell us about your goals. Our team will share details about the ${course.cardTitle} course, fees and upcoming batch timings.`}
      sectionTitle={isDigitalMarketing || isBasicComputer ? "Start Your Career Journey at a Eduwrap" : isDataAnalytics ? "Start Your Data Analytics Career with Eduwrap" : isAiMl ? "Start Your AI and Machine Learning Career at Eduwrap" : isWebDev ? "Start Your Web Development Career with Eduwrap" : isAppDev ? "Start Your Mobile App Development Career with Eduwrap" : isAutoCadSketchUp ? "Start Your Design Career with Eduwrap" : isCyberSecurity ? "Start Your Cyber Security Training in Zirakpur" : isTallyAccounting ? "Start Your Accounting Career in Zirakpur" : undefined}
      intro={isAutoCadSketchUp ? "Build practical skills through hands-on training and learn with mentors who support you at every step. Whether you want a job-oriented course in Zirakpur or a first computer course, we help you pick the right path and use your new skills with confidence." : isTallyAccounting ? "Build practical accounting skills with guidance from experienced mentors. Visit our institute in Zirakpur or send an enquiry, and we will explain the course, batches and next steps." : isCyberSecurity ? "Build practical security skills with guidance from experienced mentors. Visit our institute in Zirakpur or send an enquiry, and we will explain the course, batches and next steps." : isDigitalMarketing ? "Build practical digital marketing skills with guidance from experienced mentors who support you at every step. Learn on real tools, work on projects you can show employers, and get help with your resume and interviews." : isDataAnalytics ? "Build practical skills through hands-on training with experienced mentors. You get support at every step, from your first Excel sheet to your final dashboard, plus career guidance to help you use your new skills with confidence." : isAiMl ? "Build practical AI and machine learning skills through hands-on training, with mentors who support you at every step. Whether you are a beginner or already working in IT, we help you pick the right learning path and use your new skills with confidence." : isWebDev ? "Build practical skills through hands-on training and learn from mentors who support you at every step. Get a free career roadmap and find out which web development path suits you." : isAppDev ? "Build practical skills through hands-on training and learn from mentors who support you at every step. Get a free career roadmap and find out which app development path suits you." : undefined}
      features={isDigitalMarketing ? [
        { title: "Expert mentors", text: "Trainers who explain each topic in plain words." },
        { title: "Real-world projects", text: "Campaigns and reports you can add to your portfolio." },
      ] : isDataAnalytics ? [
        { title: "Expert Mentors", text: "Learn from experienced trainers who make SQL, Python and Power BI easier to understand." },
        { title: "Real-World Projects", text: "Apply what you learn and build work you can show in interviews." },
      ] : isAiMl ? [
        { title: "Expert mentors", text: "Learn Python, machine learning and AI tools from experienced trainers who explain tough topics in simple words." },
        { title: "Real-world projects", text: "Apply what you learn by building AI and ML projects you can show to employers." },
      ] : isWebDev ? [
        { title: "Expert Mentors", text: "Experienced trainers who make complex topics easy to follow." },
        { title: "Real World Projects", text: "Build work you can proudly show to employers." },
      ] : isAppDev ? [
        { title: "Expert Mentors", text: "Experienced trainers who make complex topics easy to follow." },
        { title: "Real World Projects", text: "Build apps you can proudly show to employers and clients." },
      ] : undefined}
      defaultCourse={course.cardTitle}
    />
    <WhyChooseUs content={isDigitalMarketing ? { ...course.whyChooseUs, title: "Why Choose Our Digital Marketing Institute in Zirakpur?", intro: "At Eduwrap, our digital marketing training gives you guidance, practice time and work you can show." } : course.whyChooseUs} />
    {isAutoCadSketchUp && <section className="webdev-content-section webdev-support autocad-details" aria-labelledby="autocad-audience-title">
      <div className="container">
        <header className="webdev-section-heading"><span><i className="fa fa-drafting-compass" aria-hidden="true" /> Plan your learning</span><h2 id="autocad-audience-title">Course Details</h2><p>Find out whether the course fits your background and get a clear plan for joining.</p></header>
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-7"><article className="webdev-info-card autocad-detail-card"><span className="webdev-info-icon"><i className="fa fa-users" aria-hidden="true" /></span><h3>Who Can Join This Course?</h3><p>This course is designed for architecture, civil and mechanical engineering students, diploma and ITI learners, interior design professionals, draftspeople, and site supervisors. It is also suitable for anyone looking to develop practical skills for a career in design or 3D visualization.</p><div className="webdev-eligibility"><i className="fa fa-check-circle" aria-hidden="true" /><span>No previous design software experience is required. Training starts with the fundamentals.</span></div></article></div>
          <div className="col-lg-5"><article className="webdev-info-card autocad-detail-card autocad-fees-card"><span className="webdev-info-icon"><i className="fa fa-tag" aria-hidden="true" /></span><h3>AutoCAD and SketchUp Course Fees in Zirakpur</h3><p>Fees vary by selected modules and batch schedule. Weekday, weekend, and flexible options are available. Contact our team for current pricing and a course plan tailored to your goals.</p><div className="autocad-fees-actions"><a className="btn" href="tel:+917740009619"><i className="fa fa-phone" aria-hidden="true" /> Call +91 7740009619</a><a className="autocad-demo-link" href="#course-enquiry">Book a free demo <i className="fa fa-arrow-right" aria-hidden="true" /></a></div></article></div>
        </div>
      </div>
    </section>}
    {isWebDev && <>
      <section className="webdev-content-section webdev-audience" aria-labelledby="who-can-join-title"><div className="container"><header className="webdev-section-heading"><span><i className="fa fa-code" aria-hidden="true" /> Your starting point</span><h2 id="who-can-join-title">Who Can Learn Full Stack Web Development?</h2><p>Whether you are starting out or ready for a career change, build the skills to bring ideas to the web.</p></header><div className="row g-3">{[
        ["graduation-cap", "Students and graduates", "Start building the practical skills for your first IT career."],
        ["rocket", "Beginners and career switchers", "Get started with no coding experience and progress one step at a time."],
        ["briefcase", "Working professionals", "Add modern web development skills to your professional toolkit."],
        ["lightbulb-o", "Freelancers and business owners", "Learn to create websites for your own ideas, services or clients."],
        ["paint-brush", "Designers", "Turn your visual designs into responsive, working websites."],
      ].map(([icon, title, text]) => <div className="col-sm-6 col-lg" key={title}><article className="webdev-info-card audience-card"><span className="webdev-info-icon"><i className={`fa fa-${icon}`} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article></div>)}</div><div className="webdev-eligibility"><i className="fa fa-check-circle" aria-hidden="true" /><span><strong>Eligibility:</strong> 10+2 pass. No prior coding knowledge needed.</span></div></div></section>
      <section className="webdev-content-section webdev-support" aria-labelledby="certificate-support-title"><div className="container"><header className="webdev-section-heading"><span><i className="fa fa-certificate" aria-hidden="true" /> Your next career step</span><h2 id="certificate-support-title">Certificate and Career Support</h2><p>Finish with recognised proof of your learning and practical help to prepare for your next role.</p></header><div className="row g-4"><div className="col-lg-6"><article className="webdev-info-card support-card"><span className="webdev-info-icon"><i className="fa fa-certificate" aria-hidden="true" /></span><h3>Course certificate</h3><p>Every student who completes the course and projects receives an Eduwrap certificate. You can check any certificate on our <Link href="/verify-certificate">Verify Certificate</Link> page, which adds trust for employers.</p><div className="webdev-credentials"><span>ISO 9001:2015 certified</span><span>MSME registered</span><span>Google Certified</span></div></article></div><div className="col-lg-6"><article className="webdev-info-card support-card"><span className="webdev-info-icon"><i className="fa fa-briefcase" aria-hidden="true" /></span><h3>Career preparation</h3><p>Our placement team helps with resume building, portfolio review, GitHub setup and mock interviews, so you are ready to apply for junior frontend, backend, full stack, React and Node.js roles.</p><div className="webdev-credentials"><span>Resume support</span><span>Portfolio review</span><span>Mock interviews</span></div></article></div></div></div></section>
      <section className="webdev-content-section webdev-modes" aria-labelledby="learning-modes-title"><div className="container"><header className="webdev-section-heading"><span><i className="fa fa-laptop" aria-hidden="true" /> Learn your way</span><h2 id="learning-modes-title">Classroom and Online Full Stack Developer Classes</h2><p>Learn with Eduwrap in the setting that works for you.</p></header><div className="row g-4 justify-content-center"><div className="col-lg-5"><article className="webdev-info-card mode-card"><span className="webdev-info-icon"><i className="fa fa-map-marker" aria-hidden="true" /></span><h3>Classroom training in Zirakpur</h3><p>Learn face to face with mentors, practise live and work with other students.</p></article></div><div className="col-lg-5"><article className="webdev-info-card mode-card"><span className="webdev-info-icon"><i className="fa fa-video-camera" aria-hidden="true" /></span><h3>Online live classes</h3><p>Join from anywhere, interact with mentors in real time and receive the same project-based curriculum and certificate.</p></article></div></div></div></section>
    </>}
    <Faq items={getCourseFaqs(course.slug)} title={isDigitalMarketing || isAiMl || isDataAnalytics || isCyberSecurity || isAppDev || isAutoCadSketchUp || isBasicComputer || isTallyAccounting ? "Frequently Asked Questions" : isWebDev ? "Web Development Course FAQs" : `Frequently Asked Questions About the ${course.cardTitle} Course`} intro={isDigitalMarketing ? "Quick answers about our digital marketing course in Zirakpur, tools, projects and job support." : isAiMl ? "Quick answers about the AI and ML course in Zirakpur, tools, projects and job support." : isDataAnalytics ? "Clear answers about the course, the tools and career support." : isWebDev ? "Answers about our full stack course, technologies, projects, certificate and career support." : isAppDev ? "Answers about mobile app development training, course tools, projects and career support." : isAutoCadSketchUp ? "Answers about AutoCAD and SketchUp classes, projects, rendering, certificate and fees." : isCyberSecurity || isTallyAccounting ? "Find clear answers about the program, learning experience, practical training and career support." : isBasicComputer ? "Find clear answers about the program, learning experience, practical training and career support." : `Quick answers about the ${course.cardTitle} course, classes, projects and career support.`} />
    <FaqJsonLd items={getCourseFaqs(course.slug)} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
     <BlogSection title={`Latest ${course.cardTitle} articles`} intro="Continue learning with practical insights related to this program." blogs={relatedBlogs} viewAll={`/blog?course=${course.slug}`} />
    <LearningCtaSection
      title={isDigitalMarketing ? "Ready to Start Your Digital Marketing Training in Zirakpur?" : isAiMl ? "Start Your AI Career Journey with Eduwrap" : isAppDev ? "Ready to Start Your App Development Course in Zirakpur?" : isBasicComputer ? "Ready to start your career? Join our computer institute in Zirakpur" : `Ready to Start the ${course.cardTitle} Course?`}
      description={isDigitalMarketing ? "You do not need to know everything before you begin. Start with the basics, practise on real tools and build a portfolio that shows what you can do. Join a digital marketing institute near Chandigarh where mentors support you at every step." : isAiMl ? "Learn practical AI and machine learning skills through real projects with expert mentors. Build your skills step by step and get ready for opportunities in AI." : isAppDev ? "Book a free demo session and see how we teach before you enrol." : `You do not need to know everything before you begin. Start learning ${course.cardTitle} step by step with hands-on practice and mentor support at Eduwrap.`}
      closing={isDigitalMarketing ? "Learn the skill. Build the portfolio. Start your marketing career with Eduwrap." : isAiMl ? "Build your AI portfolio with practical projects, expert guidance and job assistance." : `Build practical ${course.cardTitle} skills and take your next step with Eduwrap.`}
      label="Your next step starts here"
      primaryLabel="Book Free Demo Class"
      primaryHref="#course-enquiry"
      secondaryLabel="Talk to an Expert"
      secondaryHref="/contact"
    />
  </main>;
}
