import Link from "next/link";

const audiences = [
  {
    icon: "leaf",
    title: "Beginners",
    intro: "Never used a computer professionally? Start from the basics.",
    points: ["No prior experience needed", "Step-by-step, easy-to-follow teaching", "Start with the Basic Computer Course"],
  },
  {
    icon: "graduation-cap",
    title: "Students & Graduates",
    intro: "Add job-ready skills to your degree and stand out in interviews.",
    points: ["Hands-on projects for your portfolio", "Skills employers look for", "Open to students from any stream"],
  },
  {
    icon: "briefcase",
    title: "Working Professionals",
    intro: "Switch careers or grow in your current role without quitting your job.",
    points: ["Flexible batch timings", "Online study option available", "Practical, industry-focused learning"],
  },
  {
    icon: "line-chart",
    title: "Skill Upgraders",
    intro: "Already know some of it? Sharpen your skills and learn the latest tools.",
    points: ["Move from basic to advanced level", "Update your knowledge with current tools", "Ideal for freelancers and business owners"],
  },
];

export function EligibilitySection({ demoHref = "#home-demo" }: { demoHref?: string }) {
  return (
    <section className="eligibility-section" aria-labelledby="eligibility-title">
      <div className="container">
        <header className="eligibility-heading text-center">
          <span className="eligibility-label">Eligibility</span>
          <h2 id="eligibility-title">Who Can Join Eduwrap?</h2>
          <p>Whether you&apos;re just starting out or already working, there&apos;s a course and a batch that fits you.</p>
        </header>
        <div className="eligibility-grid">
          {audiences.map((audience) => (
            <article className="eligibility-card" key={audience.title}>
              <span className={`eligibility-icon eligibility-icon-${audience.icon}`} aria-hidden="true"><i className={`fa fa-${audience.icon}`} /></span>
              <h3>{audience.title}</h3>
              <p className="eligibility-intro">{audience.intro}</p>
              <ul>{audience.points.map((point) => <li key={point}><i className="fa fa-check" aria-hidden="true" />{point}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="eligibility-note"><strong>Not sure which course suits you?</strong> Book a free demo class and our team will guide you based on your background and goals.</p>
        <div className="eligibility-action"><Link href={demoHref} className="eligibility-button">Book Free Demo Class</Link></div>
      </div>
    </section>
  );
}
