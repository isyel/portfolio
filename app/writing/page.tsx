import Link from "next/link";
import type { Metadata } from "next";
import { getAll } from "@/lib/content";
import { Newsletter } from "@/components/Newsletter";

export const metadata: Metadata = { title: "Essays", description: "Notes on AI, emerging tech and better ways to build." };

// Essays in the pipeline. Move each one into content/writing/ as an .mdx file when it's written.
const upNext = [
  { cat: "AI & engineering", title: "AI code review against acceptance criteria", line: "What it catches, and what it misses." },
  { cat: "Leadership", title: "The Staff Engineer's real job is making other teams faster", line: "On leverage, RFCs and leading without the title." },
  { cat: "Product", title: "Onboarding is a revenue problem, not a UX problem", line: "What tripling completion taught me." },
  { cat: "Workflows", title: "Working for Berlin from Lagos", line: "The async habits that actually work." },
];

export default function Writing() {
  const essays = getAll("writing");
  const [featured, ...rest] = essays;
  return (
    <>
      <section className="w narrow page-hero">
        <p className="k red">Essays · every other week</p>
        <h1 className="ser display">Notes on AI, emerging tech and <em>better ways to build</em>.</h1>
        <p className="lede">Practical, tested on real teams, written for engineers and the people who lead them.</p>
      </section>

      {featured && (
        <section className="w" style={{ marginTop: 48 }}>
          <Link href={`/writing/${featured.slug}`} className="feature">
            <div className="feature-art" style={{ minHeight: 300 }}>
              <span className="k" style={{ color: "var(--paper)" }}>{featured.number} · Featured</span>
              <span className="ser">Agent<br />in the loop.</span>
            </div>
            <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
              <span className="k red">{featured.category} · {featured.readingTime}{featured.draft && <span className="badge">Draft</span>}</span>
              <span className="ser" style={{ fontSize: "clamp(30px,3.4vw,40px)", lineHeight: 1.1 }}>{featured.title}</span>
              <span style={{ color: "var(--ink-2)" }}>{featured.summary}</span>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section className="w essay-grid" style={{ marginTop: 56 }}>
          {rest.map((e) => (
            <Link key={e.slug} href={`/writing/${e.slug}`} className="essay-card">
              <span className="k red">{e.number} · {e.category}</span>
              <span className="ser" style={{ fontSize: 28, lineHeight: 1.15 }}>{e.title}</span>
              <span className="muted" style={{ fontSize: 15 }}>{e.summary}</span>
              <span className="muted" style={{ fontSize: 13 }}>{e.readingTime}</span>
            </Link>
          ))}
        </section>
      )}

      <section className="w section">
        <h2 className="ser h2" style={{ marginBottom: 24 }}>Coming up</h2>
        <div className="essay-grid">
          {upNext.map((e) => (
            <div key={e.title} className="essay-card">
              <span className="k red">{e.cat}</span>
              <span className="ser" style={{ fontSize: 26, lineHeight: 1.15 }}>{e.title}</span>
              <span className="muted" style={{ fontSize: 15 }}>{e.line}</span>
            </div>
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
