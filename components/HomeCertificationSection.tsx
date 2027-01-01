import Image from "next/image";
import Link from "next/link";

const highlights = [
  "ISO 9001:2015 certified computer training institute",
  "Practical learning guided by experienced mentors",
  "Hands-on projects you can add to your portfolio",
  "Course certificate after completing requirements and clearing dues",
  "Issued course certificates can be checked online",
  "Resume guidance and interview practice for your next step",
];

export function HomeCertificationSection() {
  return (
    <section className="home-certification-section" aria-labelledby="home-certification-title">
      <div className="container">
        <div className="home-certification-layout">
          <div className="home-certification-visual">
            <div className="home-certification-image-wrap">
              <Image
                src="/assets/images/certificate/Certificate-Eduwrap-computer-training-institute.webp"
                alt="Eduwrap course completion certificate sample with learner and course details removed"
                width={1024}
                height={1536}
                sizes="(max-width: 767px) 90vw, (max-width: 1199px) 42vw, 500px"
              />
            </div>
          </div>

          <div className="home-certification-copy">
            <span className="home-certification-eyebrow">Learn with confidence</span>
            <h2 id="home-certification-title">Get certified. <span>Stand out.</span></h2>
            <p className="home-certification-intro">
              Eduwrap is an ISO 9001:2015 certified computer training institute in Zirakpur. Build practical skills through guided classes, hands-on projects and career-focused support.
            </p>
            <ul className="home-certification-highlights">
              {highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true"><i className="fa fa-check" /></span>
                  {highlight}
                </li>
              ))}
            </ul>
            <Link className="home-certification-cta" href="/verify-certificate">
              Verify a course certificate <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
