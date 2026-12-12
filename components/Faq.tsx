"use client";

import { useState } from "react";
import Link from "next/link";

export type FaqItem = { question: string; answer: string; link?: { label: string; href: string } };

export function Faq({ items, title = "Frequently Asked Questions About Our Computer Institute in Zirakpur", intro = "Quick answers about our courses, classes, projects and job support." }: { items: FaqItem[]; title?: string; intro?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="faq-section" id="faqs" aria-labelledby="faq-title">
    <div className="container">
      <div className="faq-heading text-center">
        <span className="faq-label">Helpful information</span>
        <h2 className="fw-bold" id="faq-title">{title}</h2>
        <p>{intro}</p>
      </div>

      <div className="faq-list-wrap">
        <div className="faq-container">
          {items.map((item, index) => <div className={`faq-item${open === index ? " active" : ""}`} key={item.question}>
            <button type="button" className="faq-question d-flex align-items-center justify-content-between w-100" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>
              <span className="d-flex align-items-center"><i className="fa fa-plus" aria-hidden="true" />{item.question}</span>
            </button>
            <div className="faq-answer"><p>{item.answer}{item.link && <> <Link href={item.link.href}>{item.link.label}</Link>.</>}</p></div>
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}
