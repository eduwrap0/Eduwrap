import Link from "next/link";

type LearningCtaProps = {
  label?: string;
  title?: string;
  description?: string;
  closing?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function LearningCtaSection({
  label = "Your next step starts here",
  title = "Ready to Start Learning at a Computer Institute in Zirakpur?",
  description = "You do not need to know everything before you begin. Pick one skill, learn it well and keep moving forward. Join Eduwrap to learn, practise, build projects and get mentor support from a computer center near Chandigarh.",
  closing = "Choose your course. Start learning. Build your future with Eduwrap.",
  primaryLabel = "Explore Courses",
  primaryHref = "/courses",
  secondaryLabel = "Talk to an Expert",
  secondaryHref = "/contact",
}: LearningCtaProps) {
  return (
    <section className="learning-cta-section" aria-labelledby="learning-cta-title">
      <div className="container">
        <div className="learning-cta-inner">
          <div className="learning-cta-copy">
            <span className="learning-cta-label">{label}</span>
            <h2 id="learning-cta-title">{title}</h2>
            <p>{description}</p>
            <p className="learning-cta-highlight"><strong>{closing}</strong></p>
          </div>
          <div className="learning-cta-actions">
            <Link href={primaryHref} className="btn learning-cta-primary">{primaryLabel} <i className="fa fa-long-arrow-right" aria-hidden="true" /></Link>
            <Link href={secondaryHref} className="btn learning-cta-secondary">{secondaryLabel}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
