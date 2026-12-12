"use client";

import { useState } from "react";
import Link from "next/link";
import type { CourseModule } from "@/content/types";

export function CourseCurriculum({ modules, id = "course-curriculum", title = "Course Curriculum", intro = "A comprehensive breakdown of everything you’ll master." }: { modules: CourseModule[]; id?: string; title?: string; intro?: string }) {
  const [openModule, setOpenModule] = useState<number | null>(null);
  const splitIndex = Math.ceil(modules.length / 2);
  const columns = [modules.slice(0, splitIndex), modules.slice(splitIndex)];

  return <section className="modules-section pt-1 mb-5" id={id}>
    <div className="container mb-4"><div className="text-center"><h2 className="fw-bold text-dark">{title}</h2><p className="text-secondary col-md-8 mx-auto">{intro}</p></div></div>
    <div className="container"><div className="row module-accordion">
      {columns.map((column, columnIndex) => <div className="col-lg-6" key={columnIndex}>
        {column.map((module, localIndex) => {
          const index = (columnIndex === 0 ? 0 : splitIndex) + localIndex;
          const isOpen = openModule === index;
          const number = String(index + 1).padStart(2, "0");
          return <div className="accordion-item shadow-sm border-0 mb-3" key={module.title}>
            <h3 className="accordion-header">
              <button className={`accordion-button${isOpen ? "" : " collapsed"}`} type="button" onClick={() => setOpenModule(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={`module-${index + 1}`}>
                <span className="module-num">{number}</span>{module.title}
              </button>
            </h3>
            <div id={`module-${index + 1}`} className={`accordion-collapse collapse${isOpen ? " show" : ""}`}>
              <div className="accordion-body"><p>{module.description}{module.relatedLink && <> Related course: <Link href={module.relatedLink.href}>{module.relatedLink.label}</Link>.</>}</p>{module.topics && <p className="mb-0"><strong>Topics covered:</strong> {module.topics}</p>}</div>
            </div>
          </div>;
        })}
      </div>)}
    </div></div>
  </section>;
}
