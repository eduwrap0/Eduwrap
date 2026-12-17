import Link from "next/link";
import { site } from "@/content/site";

const steps = [
  { title: "Enquire", text: "Call, WhatsApp or fill the form. We'll help you pick the right course for your goals." },
  { title: "Free Demo Class", text: "Attend a free demo, meet the trainers and see how we teach. Fees and batch timings are shared here." },
  { title: "Register", text: "Happy with the demo? Complete a quick registration and choose your batch." },
  { title: "Start Learning", text: "Begin your classes with hands-on projects and trainer support, in the institute or online." },
];

export function AdmissionProcess({ demoHref = "#home-demo" }: { demoHref?: string }) {
  return (
    <section className="admission-process" aria-labelledby="admission-process-title">
      <div className="container">
        <header className="admission-process-heading">
          <p>Admission Process</p>
          <h2 id="admission-process-title">Start Learning in 4 Simple Steps</h2>
          <span>No complicated paperwork. Try a class first, then decide.</span>
        </header>
        <ol className="admission-process-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="admission-step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="admission-process-actions">
          <Link href={demoHref} className="admission-demo-link">Book Free Demo Class</Link>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="admission-whatsapp-link">
            <i className="fa fa-whatsapp" aria-hidden="true" /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
