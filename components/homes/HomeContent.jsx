import Image from "next/image";
import Link from "next/link";
import { bioData } from "@/data/bioData";
import { items } from "@/data/jobFeatures";
import { profileInfo } from "@/data/profileInfo";
import { portfolioData } from "@/data/portfolioData";
import { experiences } from "@/data/experience";
import { socialMediaData } from "@/data/socials";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import PixelWord from "@/components/art/PixelWord";
import PixelEmblem from "@/components/art/PixelEmblem";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import TechMarquee from "@/components/art/TechMarquee";
import Reveal from "@/components/art/Reveal";
import ProjectDirectory from "./ProjectDirectory";

const featuredConfig = [
  { id: 6, fig: "01", scene: "midnight-horizon", label: "/ FEATURED PROJECT 01" },
  { id: 5, fig: "02", scene: "quiet-sky-birds", label: "/ FEATURED PROJECT 02" },
];

const capabilityFocus = {
  1: "FLUTTER · DART · APP STORE",
  2: "NEXT.JS · REACT · EXPRESS.JS",
  3: "TENSORFLOW · PYTORCH · COMPUTER VISION",
  4: "NEXT.JS · GOLANG · RAPID POCS",
};

const capabilityCta = {
  1: { label: "Explore mobile work", href: "/portfolio" },
  2: { label: "Explore web work", href: "/portfolio" },
  3: { label: "Explore AI projects", href: "/portfolio" },
  4: { label: "Start a conversation", href: "/contact" },
};

function splitCompany(raw) {
  const [name, detail = ""] = raw.split(" — ");
  const points = detail
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { name, points };
}

export default function HomeContent() {
  const featured = featuredConfig
    .map((cfg) => ({
      ...cfg,
      project: portfolioData.find((p) => p.id === cfg.id),
    }))
    .filter((entry) => Boolean(entry.project));

  return (
    <>
      <Navbar />
      <main className="sdev-shell">
        {/* Hero */}
        <section className="sdev-hero">
          <CrosshairRow count={4} />
          <div className="sdev-hero-grid">
            <div className="sdev-hero-copy">
              <p className="sdev-section-label">
                <span className="sdev-status-sq" aria-hidden="true" />
                <span>/ SOFTWARE ENGINEER — BANGKOK, THAILAND</span>
              </p>

              <h1 className="sdev-hero-title">
                <span className="sdev-hero-line">Build Systems.</span>
                <span className="sdev-hero-solve-line">
                  <span>Solve</span>
                  <PixelWord text="Problems" />
                </span>
              </h1>

              <p className="sdev-hero-lead">
                I’m {profileInfo.name} (Team) — building full-stack web platforms,
                mobile apps, and production AI systems.
              </p>

              <div className="sdev-hero-actions">
                <Link href="#work" className="sdev-pill sdev-pill--filled">
                  Explore work <span aria-hidden="true">↓</span>
                </Link>
                <Link href="/resume" className="sdev-pill">
                  View resume <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="sdev-hero-emblem">
              <PixelEmblem badge="DEV" />
            </div>
          </div>
          <CrosshairRow count={4} />
        </section>

        {/* Dual Featured Spotlights */}
        <section className="sdev-spotlights" aria-label="Featured projects">
          {featured.map(({ project, fig, scene, label }, idx) => (
            <Reveal key={project.id} delay={idx * 90} className="sdev-spotlight">
              <span className="sdev-section-label">{label}</span>
              <div className="sdev-spotlight-body">
                <SunturPixelCanvas scene={scene} fig={fig} />
                <div className="sdev-spotlight-copy">
                  <h2 className="sdev-title-md">
                    <Link
                      href={`/portfolio#project-${project.id}`}
                      className="sdev-spotlight-link"
                    >
                      {project.title} <span aria-hidden="true">↗</span>
                    </Link>
                  </h2>
                  <p className="sdev-body">{project.desc[0]}</p>
                  <span className="sdev-award-line">
                    <span className="sdev-sq" aria-hidden="true" />
                    <span>{project.subtitle}</span>
                  </span>
                  <div className="sdev-tag-row">
                    {Array.from(new Set([...project.category, ...project.languages])).map((tag) => (
                      <span key={tag} className="sdev-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="sdev-spotlight-actions">
                    <Link
                      href={`/portfolio#project-${project.id}`}
                      className="sdev-pill"
                    >
                      Inspect project <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        {/* Highlights Marquee */}
        <TechMarquee />

        {/* Interactive Project Directory */}
        <ProjectDirectory />

        {/* Capabilities (2x2) */}
        <section className="sdev-section" aria-labelledby="capabilities-heading">
          <Reveal>
            <div className="sdev-section-head">
              <h2 id="capabilities-heading" className="sdev-section-title">
                Capabilities
              </h2>
            </div>
          </Reveal>

          <div className="sdev-cap-grid">
            {items.map((item, idx) => {
              const cta = capabilityCta[item.id] || {
                label: "Learn more",
                href: "/portfolio",
              };
              return (
                <Reveal key={item.id} delay={idx * 70} className="sdev-cap-card">
                  <span className="sdev-section-label">
                    / {item.title.toUpperCase()}
                  </span>
                  <p className="sdev-title-md">{item.description}</p>
                  <span className="sdev-cap-focus">
                    <span className="sdev-sq" aria-hidden="true" />
                    <span>FOCUS: {capabilityFocus[item.id]}</span>
                  </span>
                  <Link href={cta.href} className="sdev-pill sdev-pill--full">
                    {cta.label} <span aria-hidden="true">↗</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* About & Experience — Balanced 2-band editorial layout */}
        <section id="about" className="sdev-section" aria-labelledby="about-heading">
          <Reveal>
            <div className="sdev-section-head">
              <h2 id="about-heading" className="sdev-section-title">
                About
              </h2>
            </div>
          </Reveal>

          <div className="sdev-about-intro-band">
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
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 48vw, 260px"
                />
              </figure>
            </div>

            <div className="sdev-about-bio-col">
              <span className="sdev-section-label">/ PROFILE</span>
              <h3 className="sdev-about-name">
                {profileInfo.name} <span className="sdev-about-nick">(Team)</span>
              </h3>
              <p className="sdev-mono" style={{ color: "var(--color-cta)" }}>
                Software Engineer · Bangkok, Thailand
              </p>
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
                    {i === 0 ? "GitHub ↗" : "LinkedIn ↗"}
                  </a>
                ))}
              </div>
            </div>

            <div className="sdev-about-art">
              <SunturPixelCanvas scene="window-2am" fig="04" />
            </div>
          </div>

          <div className="sdev-about-exp-band">
            <div className="sdev-filter-head">
              <span className="sdev-section-label">/ EXPERIENCE &amp; ROLES</span>
              <Link href="/resume" className="sdev-clear-btn">
                Full resume ↗
              </Link>
            </div>

            <div className="sdev-exp-list">
              {experiences.map((exp, idx) => {
                const { name, points } = splitCompany(exp.company);
                return (
                  <Reveal key={exp.id} delay={idx * 60} className="sdev-exp-block">
                    <div className="sdev-exp-meta">
                      <span className="sdev-exp-date">{exp.session}</span>
                      <h3 className="sdev-title-md">{exp.role}</h3>
                      <span className="sdev-exp-company">{name}</span>
                    </div>
                    <ul className="sdev-exp-points">
                      {points.map((pt, i) => (
                        <li key={i}>
                          <span className="sdev-sq" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>

            <div style={{ marginTop: "24px" }}>
              <Link href="/resume" className="sdev-pill">
                Full resume &amp; education <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
