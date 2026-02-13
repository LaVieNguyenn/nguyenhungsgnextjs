"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projectFilters, projects, type ProjectCategory } from "../lib/projects";

type ProjectGalleryProps = {
  sectionClassName?: string;
};

export function ProjectGallery({ sectionClassName }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className={sectionClassName ?? "projects section"}>
      <div className="container">
        <div className="isotope-layout">
          <ul className="portfolio-filters isotope-filters" data-aos="fade-up" data-aos-delay="100">
            {projectFilters.map((filter) => (
              <li
                key={filter.key}
                className={filter.key === activeFilter ? "filter-active" : ""}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </li>
            ))}
          </ul>

          <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="200">
            {filteredProjects.map((project) => (
              <div key={project.image} className="col-lg-4 col-md-6 portfolio-item isotope-item">
                <div className="portfolio-content h-100">
                  <img src={project.image} className="img-fluid" alt="Dự án" />
                  <div className="portfolio-info">
                    {project.preview ? (
                      <a href={project.image} target="_blank" rel="noopener noreferrer" className="preview-link" title="Preview">
                        <i className="bi bi-zoom-in" />
                      </a>
                    ) : (
                      <Link href="/projects/detail" title="More Details" className="details-link">
                        <i className="bi bi-link-45deg" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
