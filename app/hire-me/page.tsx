import type { Metadata } from "next";
import { Newsletter } from "@/components/Newsletter";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Hire me",
  description: "Open to remote Staff Engineer and Engineering Manager roles.",
};

// Add real quotes here as you collect them. The section stays hidden while this is empty.
const testimonials: { quote: string; name: string; role: string }[] = [];

export default function HireMe() {
  return (
    <>
      <section className="w narrow page-hero">
        <p className="k red">Hire me</p>
        <h1 className="ser display">Open to remote <em>Staff Engineer</em> and <em>Engineering Manager</em> roles.</h1>
        <p className="lede">
          I&apos;m looking for a team where product, frontend and AI meet, and where I can raise how fast everyone ships.
          Fully remote, working with European and North American time zones.
        </p>
      </section>

      <section className="w" style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 24 }}>
        <div style={{ flex: "2 1 520px", background: "var(--card)", border: "1px solid var(--ink)", padding: 32, display: "flex", flexDirection: "column", gap: 16 }}>
          <p className="k red">Book a call</p>
          <h2 className="ser" style={{ margin: 0, fontSize: 36, fontWeight: 400 }}>A 30-minute intro call</h2>
          <p style={{ margin: 0, color: "var(--ink-2)" }}>
            Pick a time that suits you. We&apos;ll talk about your team, the problem you&apos;re hiring for, and whether I&apos;m the right fit.
          </p>
          <a className="btn" href={site.calendly} style={{ alignSelf: "flex-start" }}>Choose a time on Calendly</a>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>
            Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
        <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="band" style={{ padding: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="k">CV</p>
            <span className="ser" style={{ fontSize: 26 }}>Frontend &amp; Platform Architect, Staff track</span>
            {site.cvUpdated && <span style={{ fontSize: 14, color: "var(--rule)" }}>Updated {site.cvUpdated}</span>}
            <a className="btn btn-red" href={site.cv}>Download PDF</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="k">Elsewhere</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={`https://x.com/${site.xHandle}`}>X @{site.xHandle}</a>
            <a href={site.github}>GitHub</a>
          </div>
        </div>
      </section>

      <section className="w" style={{ marginTop: 72, display: "flex", flexWrap: "wrap", gap: 48 }}>
        <div style={{ flex: "1 1 300px" }}>
          <h2 className="ser" style={{ margin: "0 0 12px", fontSize: 30, fontWeight: 400 }}>What I bring</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Cross-team technical direction and RFCs</li>
            <li>Funnel and payments work tied to revenue</li>
            <li>AI-assisted delivery that teams keep using</li>
          </ul>
        </div>
        <div style={{ flex: "1 1 300px" }}>
          <h2 className="ser" style={{ margin: "0 0 12px", fontSize: 30, fontWeight: 400 }}>Where I fit best</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Remote-first product companies</li>
            <li>Scale-ups, Series B and later</li>
            <li>Teams adopting AI in how they build</li>
          </ul>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="w section">
          <h2 className="ser h2" style={{ marginBottom: 24 }}>What people I&apos;ve worked with say</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
            {testimonials.map((t) => (
              <figure key={t.name} style={{ flex: "1 1 300px", margin: 0, borderTop: "1px solid var(--ink)", paddingTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
                <blockquote className="ser" style={{ margin: 0, fontSize: 22, lineHeight: 1.35, fontStyle: "italic" }}>“{t.quote}”</blockquote>
                <figcaption className="muted" style={{ fontSize: 14 }}>{t.name}, {t.role}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <Newsletter />
    </>
  );
}
