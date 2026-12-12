import Link from "next/link";
import { courses } from "@/content/courses";

const goals: Array<{ goal: string; slug: string }> = [
  { goal: "Run online ads and grow a business or brand", slug: "digital-marketing" },
  { goal: "Work with AI tools and smart systems", slug: "artificial-intelligence-machine-learning" },
  { goal: "Work with numbers, reports and dashboards", slug: "data-analytics" },
  { goal: "Build websites and web apps", slug: "web-development" },
  { goal: "Build Android and iOS apps", slug: "app-development" },
  { goal: "Draw plans and 3D models for buildings and products", slug: "autocad-sketchup" },
  { goal: "Protect websites, networks and data", slug: "cyber-security" },
  { goal: "Work in accounts, GST and billing", slug: "tally-accounting" },
  { goal: "Start from zero or learn MS Office", slug: "basic-computer-course" },
];

export function CourseFinder() {
  return <section className="container course-finder-section py-5" aria-labelledby="course-finder-title">
    <div className="text-center mb-4"><span className="programs-intro-label">Course finder</span><h2 id="course-finder-title" className="fw-bold">Not Sure Which Computer Course to Choose?</h2><p className="text-secondary">Start with what you want to do. This quick guide shows which job-oriented course in Zirakpur fits your goal.</p></div>
    <div className="table-responsive"><table className="table table-hover align-middle"><thead><tr><th scope="col">If you want to...</th><th scope="col">Take this course</th></tr></thead><tbody>{goals.map(({ goal, slug }) => {
      const course = courses.find((item) => item.slug === slug)!;
      const courseLabel = `${course.name.replace(/\s+in Zirakpur$/i, "")} in Zirakpur`;
      return <tr key={slug}><td>{goal}</td><td><Link href={`/courses/${slug}`}>{courseLabel}</Link></td></tr>;
    })}</tbody></table></div>
  </section>;
}
