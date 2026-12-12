import Link from "next/link";

const features = [
  { icon: "users", title: "Expert Mentors", text: "Our trainers explain tough topics in plain words. Ask questions, clear your doubts and learn with more confidence." },
  { icon: "tasks", title: "Real-World Projects", text: "Apply each lesson to practical tasks and build projects you can show in your portfolio and resume." },
  { icon: "briefcase", title: "Job Support", text: "We help with your resume, interview preparation and career guidance, so you can work towards your next step." },
];

export function CourseWhyEduwrap() {
  return <section className="why-choose-us" aria-labelledby="courses-why-title">
    <div className="container">
      <div className="why-choose-us-heading text-center"><span className="why-choose-us-label">Why Eduwrap</span><h2 id="courses-why-title" className="fw-bold">Why Learn at Our Computer Institute in Zirakpur?</h2><p className="why-choose-us-intro">A good course gives you more than lessons. You need someone to guide you, time to practise and a chance to apply what you learn. At Eduwrap, we focus on all three, from professional IT training to everyday computer classes.</p></div>
      <div className="row g-4">
        {features.map((feature) => <div className="col-lg-3 col-md-6" key={feature.title}><article className="why-choose-card h-100"><div className="why-choose-icon" aria-hidden="true"><i className={`fa fa-${feature.icon}`} /></div><h3>{feature.title}</h3><p>{feature.text}</p></article></div>)}
        <div className="col-lg-3 col-md-6"><article className="why-choose-card h-100"><div className="why-choose-icon" aria-hidden="true"><i className="fa fa-certificate" /></div><h3>Course Certificate</h3><p>Finish your course and receive a certificate you can add to your resume. Employers can check it on our <Link href="/verify-certificate">Verify Certificate</Link> page.</p></article></div>
      </div>
    </div>
  </section>;
}
