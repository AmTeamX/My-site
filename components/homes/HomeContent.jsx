import Link from "next/link";
import { items } from "@/data/jobFeatures";
import { profileInfo } from "@/data/profileInfo";
import { portfolioData } from "@/data/portfolioData";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import PixelWord from "@/components/art/PixelWord";
import PixelEmblem from "@/components/art/PixelEmblem";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import TechMarquee from "@/components/art/TechMarquee";
import Reveal from "@/components/art/Reveal";
import { ArrowDown, ArrowUpRight } from "@/components/ui/ArrowIcon";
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
                  Explore work <ArrowDown />
                </Link>
                <Link href="/resume" className="sdev-pill">
                  View resume <ArrowUpRight />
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
                      {project.title}{" "}
                      <ArrowUpRight className="sdev-spotlight-arrow" />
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
                      Inspect project <ArrowUpRight />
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
                    {cta.label} <ArrowUpRight />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
