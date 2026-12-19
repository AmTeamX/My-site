"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bioData } from "@/data/bioData";
import { profileInfo } from "@/data/profileInfo";
import { socialMediaData } from "@/data/socials";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { projects } from "@/data/awards";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import Reveal from "@/components/art/Reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight, DocumentIcon } from "@/components/ui/ArrowIcon";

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

function splitCompany(raw) {
  const [name, detail = ""] = raw.split(" — ");
  const points = detail
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { name, points };
}

const sections = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Projects & Awards" },
  { id: "skills", label: "Technical Skills" },
];

const TAB_MODE_QUERY = "(max-width: 920px)";

export default function ResumeContent() {
  const [activeId, setActiveId] = useState(sections[0].id);
  const mainRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (sections.some((s) => s.id === hash)) {
      setActiveId(hash);
    }

    const tabModeQuery = window.matchMedia(TAB_MODE_QUERY);
    let rafId = 0;

    const updateActive = () => {
      if (tabModeQuery.matches) return;
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    const onHashChange = () => {
      const next = window.location.hash.replace("#", "");
      if (sections.some((s) => s.id === next)) {
        setActiveId(next);
      } else {
        updateActive();
      }
    };

    const onMediaChange = () => {
      if (!tabModeQuery.matches) {
        updateActive();
      }
    };

    updateActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    tabModeQuery.addEventListener("change", onMediaChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("hashchange", onHashChange);
      tabModeQuery.removeEventListener("change", onMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia(TAB_MODE_QUERY).matches) return;
    tabRefs.current[activeId]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeId]);

  const selectTab = (sectionId) => {
    setActiveId(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);
    const mainEl = mainRef.current;
    if (mainEl) {
      const top = mainEl.getBoundingClientRect().top;
      if (top < 124) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + top - 126),
          behavior: "smooth",
        });
      }
    }
  };

  const handleSectionClick = (event, sectionId) => {
    if (window.matchMedia(TAB_MODE_QUERY).matches) {
      event.preventDefault();
      selectTab(sectionId);
    } else {
      setActiveId(sectionId);
    }
  };

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId)
  );
  const prevSection = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const nextSection =
    activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;

  return (
    <>
      <Navbar />
      <main className="sdev-shell sdev-subpage">
        <CrosshairRow count={4} />

        <header className="sdev-subpage-head sdev-resume-head">
          <div className="sdev-subpage-head-copy">
            <span className="sdev-section-label">/ ABOUT &amp; CURRICULUM VITAE</span>
            <h1 className="sdev-section-title">Resume</h1>
          </div>
          <Link
            href="/resume/Pannawit_K_CV.html"
            target="_blank"
            rel="noreferrer"
            className="sdev-pill sdev-cv-btn"
          >
            <DocumentIcon className="sdev-cv-doc" />
            <span>Open CV</span>
            <ArrowUpRight className="sdev-cv-arrow" />
          </Link>
        </header>

        <div className="sdev-resume-layout">
          <aside className="sdev-sticky-col sdev-resume-sidebar" aria-label="Resume sections">
            <div className="sdev-dir-filter">
              <div className="sdev-filter-head">
                <span className="sdev-section-label">/ INDEX</span>
              </div>
              <ul className="sdev-tree">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        ref={(el) => {
                          tabRefs.current[section.id] = el;
                        }}
                        href={`#${section.id}`}
                        className="sdev-tree-btn sdev-resume-link"
                        aria-current={isActive ? "location" : undefined}
                        data-active={isActive ? "true" : "false"}
                        onClick={(event) => handleSectionClick(event, section.id)}
                      >
                        <span className="sdev-sq" aria-hidden="true" />
                        <span>{section.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <SunturPixelCanvas scene="paper-boat" fig="05" compact />
          </aside>

          <div ref={mainRef} className="sdev-resume-main">
            {/* About */}
            <section
              id="about"
              className="sdev-resume-section"
              data-active={activeId === "about" ? "true" : "false"}
            >
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ ABOUT</span>
                  </h2>
                </div>
              </Reveal>
              <div className="sdev-resume-about">
                <div className="sdev-about-portrait-col">
                  <figure className="sdev-specimen-img sdev-about-portrait">
                    <figcaption className="sdev-plotter-bar">
                      <span className="sdev-plotter-title">PORTRAIT</span>
                      <span className="sdev-plotter-fig">[ BKK ]</span>
                      <span className="sdev-plotter-status">TEAM</span>
                    </figcaption>
                    <Image
                      src={profileInfo.imageSrcOne}
                      alt={profileInfo.name}
                      width={480}
                      height={480}
                      sizes="(max-width: 640px) 88px, 230px"
                      priority
                    />
                  </figure>
                </div>

                <div className="sdev-resume-about-head">
                  <h3 className="sdev-about-name">
                    {profileInfo.name} <span className="sdev-about-nick">(Team)</span>
                  </h3>
                  <p className="sdev-mono" style={{ color: "var(--color-cta)" }}>
                    Software Engineer · Bangkok, Thailand
                  </p>
                </div>

                <div className="sdev-resume-about-body">
                  <p className="sdev-body">{bioData.descOne}</p>
                  <p className="sdev-body">{bioData.descTwo}</p>
                  <div className="sdev-tag-row">
                    {socialMediaData.slice(0, 2).map((social, i) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="sdev-tag sdev-tag--cta"
                      >
                        {i === 0 ? "GitHub" : "LinkedIn"} <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section
              id="education"
              className="sdev-resume-section"
              data-active={activeId === "education" ? "true" : "false"}
            >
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
            <section
              id="experience"
              className="sdev-resume-section"
              data-active={activeId === "experience" ? "true" : "false"}
            >
              <Reveal>
                <div className="sdev-section-head">
                  <h2 className="sdev-title-md">
                    <span className="sdev-section-label">/ EXPERIENCE</span>
                  </h2>
                </div>
              </Reveal>
              {experiences.map((exp) => {
                const { name, points } = splitCompany(exp.company);
                return (
                  <div key={exp.id} className="sdev-resume-row">
                    <span className="sdev-resume-date">{exp.session}</span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <h3 className="sdev-title-md">{exp.role}</h3>
                      <span className="sdev-exp-company">{name}</span>
                      {points.length > 0 && (
                        <ul className="sdev-exp-points">
                          {points.map((pt, i) => (
                            <li key={i}>
                              <span className="sdev-sq" aria-hidden="true" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Projects & Awards */}
            <section
              id="awards"
              className="sdev-resume-section"
              data-active={activeId === "awards" ? "true" : "false"}
            >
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
            <section
              id="skills"
              className="sdev-resume-section"
              data-active={activeId === "skills" ? "true" : "false"}
            >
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

            {/* Tabbed Prev/Next pager (iPad portrait & mobile) */}
            <nav className="sdev-resume-pager" aria-label="Resume section navigation">
              {prevSection && (
                <button
                  type="button"
                  className="sdev-pager-btn sdev-pager-btn--prev"
                  onClick={() => selectTab(prevSection.id)}
                >
                  <span className="sdev-pager-dir">
                    <ArrowLeft /> Prev
                  </span>
                  <span className="sdev-pager-label">{prevSection.label}</span>
                </button>
              )}
              {nextSection && (
                <button
                  type="button"
                  className="sdev-pager-btn sdev-pager-btn--next"
                  onClick={() => selectTab(nextSection.id)}
                >
                  <span className="sdev-pager-dir">
                    Next <ArrowRight />
                  </span>
                  <span className="sdev-pager-label">{nextSection.label}</span>
                </button>
              )}
            </nav>
          </div>
        </div>

        <SiteFooter />
      </main>
    </>
  );
}
