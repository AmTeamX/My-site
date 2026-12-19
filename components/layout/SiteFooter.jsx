import Link from "next/link";
import { socialMediaData } from "@/data/socials";
import CrosshairRow from "@/components/art/CrosshairRow";
import PixelEmblem from "@/components/art/PixelEmblem";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { ArrowUpRight, DocumentIcon } from "@/components/ui/ArrowIcon";

const socialLabels = ["GitHub", "LinkedIn", "Instagram", "Facebook"];
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Work" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="sdev-footer">
      <CrosshairRow count={8} />
      <div className="sdev-footer-grid">
        <div className="sdev-footer-col">
          <span className="sdev-section-label">/ RESUME</span>
          <p className="sdev-title-md">
            Open to full-stack engineering, AI systems, and solution architecture opportunities.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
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
            <CopyEmailButton email="amteamxmail@gmail.com" label="Copy email" />
          </div>
          <div className="sdev-footer-meta">
            <PixelEmblem badge="DEV" />
            <span className="sdev-mono">© {year} PANNAWIT KRUTNAK</span>
          </div>
        </div>

        <div className="sdev-footer-groups">
          <div className="sdev-footer-group">
            <span className="sdev-section-label">/ SOCIAL</span>
            <div className="sdev-tag-row">
              {socialMediaData.map((social, index) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="sdev-tag sdev-tag--cta"
                >
                  {socialLabels[index] || "Social"} <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>

          <div className="sdev-footer-group">
            <span className="sdev-section-label">/ NAVIGATION</span>
            <div className="sdev-tag-row">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} className="sdev-tag">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
