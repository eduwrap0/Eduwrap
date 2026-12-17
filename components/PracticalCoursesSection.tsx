import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const interestAreas: Array<{ marker: string; content: ReactNode }> = [
  { marker: "line-chart", content: <>Digital skills: Digital Marketing, AI and Machine Learning, and Data Analytics.</> },
  { marker: "code", content: <>Technology skills: Web Development, App Development and Cyber Security.</> },
  { marker: "pencil", content: <>Design skills: AutoCAD and SketchUp for 2D drafting and 3D models.</> },
  { marker: "briefcase", content: <>Business skills: Tally and Accounting with GST, TDS and payroll.</> },
  { marker: "desktop", content: <>Computer basics: MS Office, email and internet skills for study and work.</> },
];

export function PracticalCoursesSection() {
  return (
    <section className="practical-courses-section" aria-labelledby="practical-courses-title">
      <div className="container">
        <div className="practical-courses-layout">
          <div className="practical-courses-intro">
            <Image
              className="practical-courses-image"
              src="/assets/images/about_mentor.webp"
              alt="Mentor guiding students during practical training at Eduwrap computer institute in Zirakpur"
              width={640}
              height={640}
              sizes="(max-width: 991px) 100vw, 45vw"
            />
            <h2 id="practical-courses-title" className="fw-bold">Find the Right Computer Course in Zirakpur for Your Career</h2>
            <p>Choosing a course is easier when you know what you want to do. Eduwrap is a computer institute in Zirakpur that brings technology, marketing, data, design, accounts and computer basics together in one place, so you can compare options and pick what fits your studies, work or career plans.</p>
            <p>Whether you are a beginner or already have some experience, our job-oriented courses give you a clear way to learn, practise and build skills step by step.</p>
          </div>

          <div className="practical-courses-interests">
            <div className="practical-courses-subtitle">Find your area of interest</div>
            <div className="practical-courses-list">
              {interestAreas.map((area, index) => (
                <article className="practical-interest-card" key={index}>
                  <span className="practical-interest-marker" aria-hidden="true"><i className={`fa fa-${area.marker}`} /></span>
                  <div><small>Skill path {String(index + 1).padStart(2, "0")}</small><p>{area.content}</p></div>
                </article>
              ))}
            </div>
            <p className="practical-courses-closing">Want to explore more skill paths? Browse all our courses and find the one that fits your goals.</p>
            <Link href="/courses" className="practical-courses-link">View All Courses</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
