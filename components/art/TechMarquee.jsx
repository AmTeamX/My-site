const HIGHLIGHTS = [
  "NEXT.JS · REACT",
  "GOLANG",
  "PYTHON · AI / ML",
  "FLUTTER · DART",
  "OMISE · SOFTWARE ENGINEER AI INTERN",
  "NSC 2025 · HONORABLE MENTION",
  "KKU AI HACKATHON · 1ST PRIZE",
  "BLINKDX · 95% ACCURACY",
  "MUICT OPEN HOUSE · 200+ CONCURRENT USERS",
  "MAHIDOL UNIVERSITY · B.SC. ICT",
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="sdev-marquee-group" aria-hidden={hidden || undefined}>
      {HIGHLIGHTS.map((item) => (
        <span key={`${hidden ? "dup-" : ""}${item}`} className="sdev-marquee-item">
          <span className="sdev-marquee-badge">{item}</span>
        </span>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className="sdev-marquee-section" aria-label="Highlights and technologies">
      <div className="sdev-marquee-head">
        <span className="sdev-section-label">/ HIGHLIGHTS</span>
      </div>
      <div className="sdev-marquee-viewport">
        <div className="sdev-marquee-track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  );
}
