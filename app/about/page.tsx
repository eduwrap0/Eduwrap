import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Faq } from "@/components/Faq";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { aboutFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";
import { applySeoMetadata } from "@/lib/seo";

const defaultMetadata: Metadata = pageMetadata(
  "About Eduwrap | Computer Training Institute in Zirakpur",
  "Eduwrap is an ISO 9001:2015 certified computer training institute in Zirakpur near Chandigarh. Practical courses, expert mentors, real projects and career support since 2022.",
  "/about",
  ["about Eduwrap", "computer training institute in Zirakpur", "ISO certified computer institute", "computer institute near Chandigarh", "practical computer courses Zirakpur", "web development course Zirakpur", "data analytics course Zirakpur", "Eduwrap"],
);
export async function generateMetadata(): Promise<Metadata> {
  const title = "About Eduwrap | Computer Training Institute in Zirakpur";
  const description = "ISO 9001:2015 certified institute near Chandigarh. Expert mentors, hands-on practice and portfolio projects. 1,200+ learners trained since 2022.";
  const image = "/assets/images/eduwrap2.webp";
  const metadata = await applySeoMetadata("/about", {
    ...defaultMetadata,
    openGraph: { ...defaultMetadata.openGraph, type: "website", title, description, url: "https://eduwrap.com/about", images: [{ url: image, alt: "Students learning at Eduwrap Computer Training Institute, Zirakpur" }] },
    twitter: { ...defaultMetadata.twitter, card: "summary_large_image", title, description, images: [image], site: "@eduwrap1", creator: "@eduwrap1" },
    robots: { index: true, follow: true },
  });
  return metadata;
}

const values = [
  { icon: "shield", title: "Integrity First", text: "Transparent education and honest career guidance at every step." },
  { icon: "lightbulb-o", title: "Always Evolving", text: "Learning experiences that evolve with tools, roles, and industry needs." },
  { icon: "trophy", title: "Student Success", text: "Every decision begins with the skills and confidence our learners need." },
];

const milestones = [
  { year: "2022", title: "Established", text: "Eduwrap begins its journey with a focus on practical, career-focused learning." },
  { year: "Growth", title: "Expanding Our Vision", text: "Full-stack development and data analytics tracks grow with dedicated mentors." },
  { year: "Today", title: "Learning Meets AI", text: "Generative AI is added to core courses to help learners keep their skills current." },
  { year: "1,200+", title: "A Growing Community", text: "Learners trained through practical, career-focused education." },
];

export default function AboutPage() {
  return <main className="about-page">
    <Hero compact title="About Eduwrap" text="Empowering learners with practical skills, expert mentorship, and a clear path to career growth. Eduwrap is a certified computer training institute in Zirakpur, near Chandigarh." />

    <section className="about-story">
      <div className="container"><div className="row align-items-center g-5">
        <div className="col-lg-6">
          <div className="about-story-visual">
            <Image src="/assets/images/eduwrap2.webp" alt="Eduwrap learners collaborating during a practical session" width={720} height={520} className="about-story-image" priority />
            <div className="about-story-note"><i className="fa fa-quote-left" aria-hidden="true" /><p>Practical learning.<br />Real confidence.</p></div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="about-story-copy"><span className="section-tag">Our Story</span><h2>Education Should Prepare You for What Comes Next</h2><p>Eduwrap was established in 2022 to close the distance between classroom knowledge and the skills people need at work. We make learning practical and focused, with mentors who understand the industry.</p><p>Our goal is simple: help every learner move forward with stronger skills, clearer direction and work they can confidently showcase. Today we teach at our computer training institute in Zirakpur, near Chandigarh, with courses ranging from the Basic Computer Course to Web Development, Data Analytics, Cyber Security, Tally and Accounting, and more.</p>
            <div className="about-story-points"><StoryPoint icon="briefcase" title="Industry-Relevant" text="Skills shaped around real roles and workflows." /><StoryPoint icon="users" title="Learner-Focused" text="Guidance that respects individual progress." /></div>
          </div>
        </div>
      </div></div>
    </section>

    <section className="about-values">
      <div className="container"><div className="about-section-heading text-center"><span className="section-tag">What Guides Us</span><h2>Values We Put Into Practice</h2><p>Principles that shape how we teach, mentor, and support every learner.</p></div>
        <div className="row g-4">{values.map((value, index) => <div className="col-md-4" key={value.title}><article className="about-value-card h-100"><span className="about-value-number">0{index + 1}</span><div className="about-value-icon"><i className={`fa fa-${value.icon}`} aria-hidden="true" /></div><h3>{value.title}</h3><p>{value.text}</p></article></div>)}</div>
      </div>
    </section>

    <section className="about-journey">
      <div className="container"><div className="row align-items-center g-5">
        <div className="col-lg-6"><span className="section-tag">Our Journey</span><h2>Our Journey: How Eduwrap Has Grown Since 2022</h2><p className="about-journey-intro">We continue to grow with one constant focus: learning that creates practical value.</p><div className="about-timeline">{milestones.map((milestone) => <Journey key={milestone.year} {...milestone} />)}</div></div>
        <div className="col-lg-6"><div className="about-journey-image-wrap"><Image src="/assets/images/about_mentor.webp" alt="An Eduwrap mentor guiding learners" width={700} height={600} className="about-journey-image" /><span className="about-image-accent" aria-hidden="true" /></div></div>
      </div></div>
    </section>

    <WhyChooseUs content={{ title: "Why Learn at Eduwrap Computer Training Institute", intro: "A good course should give you more than lessons. You need someone to guide you, time to practise, and chances to use what you learn. At Eduwrap, we focus on all three.", reasons: [
      { icon: "users", title: "Learn from Experienced Mentors", text: "Our mentors explain each topic in simple steps. Ask questions, clear your doubts and learn with more confidence." },
      { icon: "life-ring", title: "Put What You Learn into Practice", text: "Our practical courses include tasks and exercises that help you apply what you have learned." },
      { icon: "laptop", title: "Build Projects You Can Show", text: "Real projects give you work to add to your portfolio and help you see how your skills apply in real situations." },
      { icon: "comments", title: "Get Ready for Your First Job", text: "Career-focused training helps you build practical skills and take your next step towards work." },
    ] }} />
    <Faq items={aboutFaqs} title="Frequently Asked Questions" intro="Find clear answers about Eduwrap, our learning approach, practical training and career support." />
    <FaqJsonLd items={aboutFaqs} />
  </main>;
}

function StoryPoint({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div className="about-story-point"><span><i className={`fa fa-${icon}`} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></div>;
}

function Journey({ year, title, text }: { year: string; title: string; text: string }) {
  return <article className="about-timeline-item"><div className="about-timeline-year">{year}</div><div><h3>{title}</h3><p>{text}</p></div></article>;
}
