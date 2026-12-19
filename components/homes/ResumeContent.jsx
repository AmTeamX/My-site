"use client";

import Link from "next/link";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { projects } from "@/data/awards";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import Reveal from "@/components/art/Reveal";

const languages = [
  { name: "TypeScript", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "Python", level: "Advanced" },
  { name: "Dart", level: "Intermediate" },
  { name: "Golang", level: "Intermediate" },
  { name: "PHP", level: "Intermediate" },
  { name: "C/C++", level: "Fundamental" },
  { name: "SQL", level: "Advanced" },
];

const sections = [
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Projects & Awards" },
  { id: "skills", label: "Technical Skills" },
];

export default function ResumeContent() {
  return (
    <>
      <Navbar />
      <main className="sdev-shell sdev-subpage">
        <CrosshairRow count={4} />

        <header className="sdev-subpage-head">
          <div className="sdev-subpage-head-copy">
            <span className="sdev-section-label">/ CURRICULUM VITAE</span>
            <h1 className="sdev-section-title">Resume</h1>
          </div>
          <Link
            href="/resume/Pannawit_K_CV.html"
            target="_blank"
            rel="noreferrer"
            className="sdev-pill sdev-pill--filled"
          >
            Open CV <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="sdev-resume-layout">
          <aside className="sdev-sticky-col sdev-resume-sidebar" aria-label="Resume sections">
            <div className="sdev-dir-filter">
              <div className="sdev-filter-head">
                <span className="sdev-section-label">/ INDEX</span>
              </div>
              <ul className="sdev-tree">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="sdev-tree-btn sdev-resume-link"
                    >
                      <span className="sdev-sq" aria-hidden="true" />
                      <span>{section.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <SunturPixelCanvas scene="paper-boat" fig="05" compact />
          </aside>

          <div className="sdev-resume-main">
            {/* Education */}
            <section id="education" className="sdev-resume-section">
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ EDUCATION</span>
                  </h2>
                </div>
              </Reveal>
              {education.map((edu) => (
                <div key={edu.id} className="sdev-resume-row">
                  <span className="sdev-resume-date">{edu.session}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="sdev-title-md">{edu.cardTitle}</h3>
                    <p className="sdev-body">{edu.cardSubtitleSecondary}</p>
                    {edu.locatopn && <p className="sdev-body">{edu.locatopn}</p>}
                  </div>
                </div>
              ))}
            </section>

            {/* Experience */}
            <section id="experience" className="sdev-resume-section">
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ EXPERIENCE</span>
                  </h2>
                </div>
              </Reveal>
              {experiences.map((exp) => (
                <div key={exp.id} className="sdev-resume-row">
                  <span className="sdev-resume-date">{exp.session}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="sdev-title-md">{exp.role}</h3>
                    <p className="sdev-body">{exp.company}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Projects & Awards */}
            <section id="awards" className="sdev-resume-section">
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ PROJECTS &amp; AWARDS</span>
                  </h2>
                </div>
              </Reveal>
              {projects.map((proj) => (
                <div key={proj.id} className="sdev-resume-row">
                  <span className="sdev-resume-date">{proj.role}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <h3 className="sdev-title-md">{proj.title}</h3>
                    <ul className="sdev-exp-points">
                      {proj.details.map((d, i) => (
                        <li key={i}>
                          <span className="sdev-sq" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </section>

            {/* Technical Skills */}
            <section id="skills" className="sdev-resume-section">
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ TECHNICAL SKILLS</span>
                  </h2>
                </div>
              </Reveal>
              <div className="sdev-skills-grid">
                {languages.map((lang) => (
                  <div key={lang.name} className="sdev-skill-card">
                    <span className="sdev-skill-name">{lang.name}</span>
                    <span className="sdev-skill-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <SiteFooter />
      </main>
    </>
  );
}
