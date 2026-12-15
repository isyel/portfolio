import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/site.config";
import { Portrait } from "@/components/Portrait";

export const metadata: Metadata = { title: "About", description: "From founder to Staff Engineer." };

const timeline: [string, string, React.ReactNode][] = [
  ["2021 – now", "360dialog, Berlin (remote)", "Senior Frontend Engineering Architect, working at Staff level across teams"],
  ["2021 – 2024", "Innoloft, Aachen (contract)", "Frontend Developer: pipeline and forms tools for LoftOS"],
  ["2019 – 2020", "Ecagon Technologies", "Co-founder and technical lead, led a team of 7 across e-commerce, media and real estate products"],
];
const topics = [
  "AI-native engineering teams",
  "Claude Code and agent workflows",
  "Staff+ engineering",
  "remote, async leadership",
  "onboarding and conversion",
  "building from Africa for global teams",
];

export default function About() {
  return (
    <>
      <section className="w page-hero" style={{ flexDirection: "row", flexWrap: "wrap", gap: 56, alignItems: "flex-end" }}>
        <div style={{ flex: "3 1 560px", display: "flex", flexDirection: "column", gap: 24 }}>
          <p className="k red">About</p>
          <h1 className="ser display" style={{ fontSize: "clamp(44px,6vw,76px)" }}>
            I help teams build faster, and I write about <em>how AI changes the work</em>.
          </h1>
          <p className="lede">
            Staff-level engineer at 360dialog, a Berlin company powering WhatsApp Business for thousands of businesses.
            Based in Nigeria, working remotely across Europe since 2021.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
            <a className="btn" href={site.cv}>Download the 1-page CV</a>
            <Link href="/how-i-lead" style={{ fontWeight: 500 }}>How I lead →</Link>
          </div>
        </div>
        <Portrait style={{ flex: "1 1 300px", maxWidth: 380 }} />
      </section>

      <section className="w section" style={{ display: "flex", flexWrap: "wrap", gap: 56 }}>
        <div className="prose dropcap" style={{ flex: "1 1 440px" }}>
          <h2 className="ser h2" style={{ marginTop: 0 }}>From founder to <em>Staff Engineer</em></h2>
          <p>
            I started by co-founding a software company, Ecagon, and leading a team of 7. When COVID froze our projects I
            learned the hardest parts of leadership early.
          </p>
          <p>
            At Innoloft I led a pipeline tool and a forms tool that became part of a paid product, LoftOS. At 360dialog I
            grew from frontend engineer to frontend architect, and now work at Staff level: setting direction across teams,
            writing RFCs and building the AI workflows that help us ship.
          </p>
        </div>
        <div style={{ flex: "1 1 400px" }}>
          {timeline.map(([d, t, s]) => (
            <div key={t} style={{ display: "flex", gap: 20, padding: "22px 0", borderTop: "1px solid var(--ink)" }}>
              <span className="ser red" style={{ flex: "0 0 120px", fontStyle: "italic" }}>{d}</span>
              <div>
                <span style={{ fontWeight: 600 }}>{t}</span>
                <p style={{ margin: "2px 0 0", color: "var(--ink-2)", fontSize: 15 }}>{s}</p>
              </div>
            </div>
          ))}
          <div className="rule-end" />
        </div>
      </section>

      <section className="w section">
        <p className="k">Talk to me about</p>
        <p className="ser" style={{ margin: "14px 0 0", fontSize: "clamp(28px,3.4vw,40px)", lineHeight: 1.3 }}>
          {topics.map((t, i) => (
            <span key={t}>
              {i > 0 && <span className="red"> / </span>}
              {i === 0 ? t[0].toUpperCase() + t.slice(1) : t}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
