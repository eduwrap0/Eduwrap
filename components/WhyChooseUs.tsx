import type { WhyChooseContent } from "@/content/types";

const defaultContent: WhyChooseContent = {
  title: "Why Choose Eduwrap as Your Computer Institute in Zirakpur?",
  intro: "A good course gives you more than lessons. You need someone to guide you, time to practise and a chance to use what you learn. At Eduwrap we focus on all three.",
  reasons: [
  {
    icon: "users",
    title: "Learn from experienced mentors",
    text: "Our trainers explain each topic in plain words. Ask questions, clear doubts and learn at a pace that builds confidence.",
  },
  {
    icon: "life-ring",
    title: "Practise in every class",
    text: "You learn more when you use your skills. Our practical skill courses online include tasks and exercises that help you apply what you’ve learned.",
  },
  {
    icon: "laptop",
    title: "Build projects you can show",
    text: "Real projects give you work for your portfolio and show employers what you can do.",
  },
  {
    icon: "comments",
    title: "Get ready for your first job",
    text: "Resume help, interview practice and career guidance prepare you for a computer course with job placement support, not just a certificate.",
  },
  ],
};

export function WhyChooseUs({ content = defaultContent }: { content?: WhyChooseContent }) {
  return (
    <section className="why-choose-us" aria-labelledby="why-choose-us-title">
      <div className="container">
        <div className="why-choose-us-heading text-center">
          <span className="why-choose-us-label">The Eduwrap advantage</span>
          <h2 id="why-choose-us-title" className="fw-bold">{content.title}</h2>
          <p className="why-choose-us-intro">{content.intro}</p>
        </div>
        <div className="row g-4">
          {content.reasons.map((reason) => (
            <div className="col-lg-3 col-md-6" key={reason.title}>
              <article className="why-choose-card h-100">
                <div className="why-choose-icon" aria-hidden="true">
                  <i className={`fa fa-${reason.icon}`} />
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
