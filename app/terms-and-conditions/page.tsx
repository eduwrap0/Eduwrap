import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { applySeoMetadata } from "@/lib/seo";

const path = "/terms-and-conditions";
const title = "Terms and Conditions | Eduwrap Computer Training Institute";
const description = "Read the terms and conditions for Eduwrap Computer Training Institute courses, demo classes, admissions, fees, refunds, certificates, placement assistance and website use.";
const defaultMetadata: Metadata = {
  ...pageMetadata(title, description, path, [
    "Eduwrap terms and conditions",
    "Eduwrap course terms",
    "computer training institute terms and conditions",
    "course admission and refund terms",
    "Eduwrap student policies",
  ]),
  robots: { index: true, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  return applySeoMetadata(path, defaultMetadata);
}

export default function TermsAndConditionsPage() {
  return (
    <main>
      <Hero compact title="Terms and Conditions" text="The terms that apply to Eduwrap courses, demo classes and services." />
      <section className="privacy-policy-section">
        <div className="container">
          <div className="privacy-policy-layout">
            <aside className="privacy-policy-summary">
              <i className="fa fa-file-text-o" aria-hidden="true" />
              <h2>Course and Service Terms</h2>
              <p>Please read these terms before registering for or attending an Eduwrap course.</p>
            </aside>
            <div className="privacy-policy-content">
              <p className="privacy-policy-lead">
                These terms explain the conditions that apply when you use the Eduwrap website and services. Visit us at <a href="https://eduwrap.com/">https://eduwrap.com/</a>. These terms are published at <a href="https://eduwrap.com/terms-and-conditions">https://eduwrap.com/terms-and-conditions</a>.
              </p>

              <section>
                <h2>1. About these terms</h2>
                <p>These terms apply to the Eduwrap website and to every course, demo class and service offered by Eduwrap Computer Training Institute (“Eduwrap”, “we”). By enquiring, registering or attending, you agree to them.</p>
              </section>

              <section>
                <h2>2. Admission and eligibility</h2>
                <p>Give accurate details and documents when you register. A seat is confirmed once we accept your registration and receive the fee due.</p>
                <p>If you are under 18, a parent or guardian must agree to these terms and sign your registration.</p>
              </section>

              <section>
                <h2>3. Fees and payment</h2>
                <p>The course fee, instalment dates and inclusions are those written on your registration form or receipt. Pay by the due date and keep every receipt.</p>
                <p>Late payment may lead to a pause in class access until dues are cleared.</p>
              </section>

              <section>
                <h2>4. Refunds</h2>
                <p>Request a refund in writing or by email, with your receipt. We review each request based on when it is made and how much of the course has been delivered.</p>
                <p>If we cancel a course before it starts, we refund the full fee. If we stop a course midway and cannot offer a suitable alternative, we refund the fee for the part not taught.</p>
              </section>

              <section>
                <h2>5. Batches and online classes</h2>
                <p>We may change timings, trainers, syllabus details or mode of teaching when needed, and will tell you in advance where possible.</p>
                <p>Online class links and recordings are for your own use only.</p>
              </section>

              <section>
                <h2>6. Certificates</h2>
                <p>A course certificate is issued after you complete the required assessments and projects and clear all dues. It can be checked on our <a href="/verify-certificate">Verify Certificate page</a>.</p>
              </section>

              <section>
                <h2>7. Placement assistance</h2>
                <p>We help with resumes, interview practice, career guidance and job openings. This is assistance, not a guarantee of a job, interview or salary. Hiring decisions rest with employers, and salary figures shown on our website are indicative.</p>
              </section>

              <section>
                <h2>8. Conduct and use of equipment</h2>
                <p>Treat students and staff with respect and follow lab rules. You may be asked to pay for damage caused deliberately or carelessly.</p>
                <p>Cyber security tools and techniques may be used only in authorised labs. Using them on any system without permission can be a criminal offence and leads to immediate removal.</p>
                <p>We may suspend or remove a student for serious or repeated misconduct, after hearing their side.</p>
              </section>

              <section>
                <h2>9. Course material and your work</h2>
                <p>Our notes, recordings, assignments and website content belong to Eduwrap or their owners. Do not copy, share or sell them. Your own project work remains yours.</p>
              </section>

              <section>
                <h2>10. Photos, testimonials and privacy</h2>
                <p>We ask for your permission before using your photo, video, name or review in publicity. You may withdraw it at any time. We handle personal information as described in our <a href="/privacy-policy">Privacy Policy</a>.</p>
              </section>

              <section>
                <h2>11. Website use and third-party names</h2>
                <p>Do not misuse the website or try to access it without authority. Software and platform names belong to their owners, and naming them does not mean they endorse Eduwrap. Visit our website at <a href="https://eduwrap.com/">https://eduwrap.com/</a>. You can read these terms at <a href="https://eduwrap.com/terms-and-conditions">https://eduwrap.com/terms-and-conditions</a>.</p>
              </section>

              <section>
                <h2>12. Liability</h2>
                <p>We take reasonable care in our teaching and services. We are not responsible for lost personal belongings or for interruptions beyond our control. Where the law allows, our total liability is limited to the fee you paid for the course. Nothing here limits your rights as a consumer.</p>
              </section>

              <section>
                <h2>13. Disputes, law and changes</h2>
                <p>Please raise a concern with us first; we aim to reply as soon as reasonably possible. These terms are governed by the laws of India, and courts at SAS Nagar (Mohali), Punjab have jurisdiction, subject to your statutory right to approach a consumer commission.</p>
                <p>We may update these terms. The terms in force on your registration date apply to your admission.</p>
              </section>

              <section>
                <h2>14. Contact us</h2>
                <p>{site.name} Computer Training Institute, 2nd Floor, SCO 4, Balaji Enclave, Patiala Road, Badal Colony, Utrathiya, Zirakpur, Punjab 140603.</p>
                <p>Phone: <a href={site.phoneHref}>{site.phone}</a>. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
