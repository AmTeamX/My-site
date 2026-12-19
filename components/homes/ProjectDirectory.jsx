"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { filterButtons, portfolioData } from "@/data/portfolioData";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import { PROJECT_COVER_SCENES } from "@/components/art/sunturScenes";
import Reveal from "@/components/art/Reveal";

const DIRECTORY_SCENES = {
  All: { scene: "station-rain", fig: "03A" },
  "Mobile Dev": { scene: "sea-train", fig: "03B" },
  "Web Dev": { scene: "blue-stairs", fig: "03C" },
  "AI/ML": { scene: "lighthouse-signal", fig: "03D" },
};

export default function ProjectDirectory() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(null);

  const ordered = useMemo(() => [...portfolioData].reverse(), []);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? ordered
        : ordered.filter((p) => p.category.includes(activeCategory)),
    [activeCategory, ordered]
  );

  const directoryScene = DIRECTORY_SCENES[activeCategory] || DIRECTORY_SCENES.All;

  return (
    <section id="work" className="sdev-section">
      <Reveal>
        <div className="sdev-section-head">
          <h2 className="sdev-section-title">
            Selected Work
          </h2>
        </div>
      </Reveal>

      <div className="sdev-directory-grid">
        <aside className="sdev-sticky-col sdev-dir-sidebar" aria-label="Filter projects">
          <div className="sdev-dir-filter">
            <div className="sdev-filter-head">
              <span className="sdev-section-label">/ FILTER</span>
              {activeCategory !== "All" && (
                <button
                  type="button"
                  className="sdev-clear-btn"
                  onClick={() => setActiveCategory("All")}
                >
                  Clear
                </button>
              )}
            </div>

            <ul className="sdev-tree">
              {filterButtons.map((btn) => {
                const active = activeCategory === btn.text;
                return (
                  <li key={btn.id}>
                    <button
                      type="button"
                      className="sdev-tree-btn"
                      aria-pressed={active}
                      onClick={() => {
                        setActiveCategory(btn.text);
                        setOpenId(null);
                      }}
                    >
                      <span className="sdev-tree-check" aria-hidden="true">
                        {active && <span className="sdev-tree-check-fill" />}
                      </span>
                      <span>{btn.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <SunturPixelCanvas
            scene={directoryScene.scene}
            fig={directoryScene.fig}
            compact
          />
        </aside>

        <div className="sdev-table-wrap">
          <div className="sdev-table-header" aria-hidden="true">
            <span>/ Stack</span>
            <span>/ Project</span>
            <span>/ Category</span>
            <span />
          </div>

          {filtered.map((project) => {
            const isOpen = openId === project.id;
            const panelId = `dir-panel-${project.id}`;
            return (
              <div
                key={project.id}
                className="sdev-row"
                data-open={isOpen ? "true" : "false"}
              >
                <button
                  type="button"
                  className="sdev-row-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                >
                  <span className="sdev-row-stack">
                    <span className="sdev-sq" aria-hidden="true" />
                    <span>{project.languages[0] || project.project}</span>
                  </span>
                  <span className="sdev-row-title">{project.title}</span>
                  <span className="sdev-row-cats">
                    {project.category.map((cat) => (
                      <span key={cat} className="sdev-tag">
                        {cat}
                      </span>
                    ))}
                  </span>
                  <span className="sdev-row-plus" aria-hidden="true">
                    +
                  </span>
                </button>

                <div id={panelId} className="sdev-row-panel">
                  <div className="sdev-row-panel-inner">
                    <div className="sdev-row-content">
                      <div className="sdev-row-thumb" style={{ border: 0, background: "transparent" }}>
                        {isOpen && (
                          <SunturPixelCanvas
                            scene={PROJECT_COVER_SCENES[project.id] || "midnight-horizon"}
                            fig={String(project.id).padStart(2, "0")}
                            compact
                          />
                        )}
                      </div>
                      <div className="sdev-row-details">
                        <span className="sdev-award-line">
                          <span className="sdev-sq" aria-hidden="true" />
                          <span>{project.subtitle}</span>
                        </span>
                        {project.desc.map((line, index) => (
                          <p key={index} className="sdev-body">
                            {line}
                          </p>
                        ))}
                        <div className="sdev-tag-row">
                          {project.languages.map((lang) => (
                            <span key={lang} className="sdev-tag sdev-tag--cta">
                              {lang}
                            </span>
                          ))}
                        </div>
                        <div className="sdev-row-actions">
                          <Link
                            href={`/portfolio#project-${project.id}`}
                            className="sdev-pill"
                          >
                            View details <span aria-hidden="true">↗</span>
                          </Link>
                          {project.previewLink && (
                            <a
                              href={project.previewLink}
                              target="_blank"
                              rel="noreferrer"
                              className="sdev-pill"
                            >
                              Live / News <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sdev-tile-grid">
        <Link href="/portfolio" className="sdev-tile">
          <span>All projects</span>
          <span className="sdev-tile-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <Link href="/resume" className="sdev-tile">
          <span>View resume</span>
          <span className="sdev-tile-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <Link href="/contact" className="sdev-tile">
          <span>Get in touch</span>
          <span className="sdev-tile-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </section>
  );
}
