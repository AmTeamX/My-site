"use client";

import Image from "next/image";
import { useState } from "react";
import { filterButtons, portfolioData } from "@/data/portfolioData";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import { PROJECT_COVER_SCENES } from "@/components/art/sunturScenes";
import Reveal from "@/components/art/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowIcon";

export default function PortfolioContent() {
  const [activeTab, setActiveTab] = useState("All");
  const [showOriginalIds, setShowOriginalIds] = useState({});
  const sorted = [...portfolioData].reverse();
  const filtered =
    activeTab === "All"
      ? sorted
      : sorted.filter((project) => project.category.includes(activeTab));

  const toggleOriginal = (id) => {
    setShowOriginalIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <Navbar />
      <main className="sdev-shell sdev-subpage">
        <CrosshairRow count={4} />

        <header className="sdev-subpage-head">
          <div className="sdev-subpage-head-copy">
            <span className="sdev-section-label">
              / PORTFOLIO — SOFTWARE ENGINEERING
            </span>
            <h1 className="sdev-section-title">Selected projects</h1>
            <p className="sdev-body">
              Web, mobile, and AI systems I’ve designed and engineered.
            </p>
          </div>
        </header>

        <div className="sdev-filter-bar" aria-label="Filter projects">
          {filterButtons.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={activeTab === filter.text}
              onClick={() => setActiveTab(filter.text)}
              className="sdev-pill"
            >
              {filter.text}
            </button>
          ))}
        </div>

        <section className="sdev-portfolio-grid" aria-label="Project list">
          {filtered.map((project, idx) => {
            const figLabel = String(project.id).padStart(2, "0");
            const showOriginal = Boolean(showOriginalIds[project.id]);
            const scene = PROJECT_COVER_SCENES[project.id] || "midnight-horizon";

            return (
              <Reveal key={project.id} delay={Math.min(idx * 50, 200)}>
                <article id={`project-${project.id}`} className="sdev-project-row">
                  {showOriginal ? (
                    <figure className="sdev-specimen-img">
                      <figcaption className="sdev-plotter-bar">
                        <span className="sdev-plotter-title">EDITORIAL PRINT</span>
                        <span className="sdev-plotter-fig">[ PROJECT {figLabel} ]</span>
                        <span className="sdev-plotter-status">{project.project}</span>
                      </figcaption>
                      <Image
                        src={project.imgSrc}
                        alt={project.title}
                        width={800}
                        height={500}
                        sizes="(max-width: 640px) 100vw, (max-width: 1180px) 310px, 270px"
                      />
                    </figure>
                  ) : (
                    <SunturPixelCanvas scene={scene} fig={figLabel} compact />
                  )}

                  <div className="sdev-project-copy">
                    <div className="sdev-tag-row">
                      {project.category.map((cat) => (
                        <span key={cat} className="sdev-tag">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h2 className="sdev-title-md">{project.title}</h2>
                    <span className="sdev-award-line">
                      <span className="sdev-sq" aria-hidden="true" />
                      <span>{project.subtitle}</span>
                    </span>
                    {project.desc.map((description, index) => (
                      <p key={index} className="sdev-body">
                        {description}
                      </p>
                    ))}
                    <dl className="sdev-project-meta">
                      <div>
                        <dt>/ Stack</dt>
                        <dd>{project.languages.join(", ")}</dd>
                      </div>
                      {project.client !== "N/A" && (
                        <div>
                          <dt>/ Client / Event</dt>
                          <dd>{project.client}</dd>
                        </div>
                      )}
                    </dl>
                    <div className="sdev-project-actions">
                      <button
                        type="button"
                        className="sdev-pill"
                        onClick={() => toggleOriginal(project.id)}
                      >
                        {showOriginal ? "Pixel art" : "Illustration"}
                      </button>
                      {project.previewLink && (
                        <a
                          className="sdev-pill"
                          href={project.previewLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit project <ArrowUpRight />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
