import type { Metadata } from "next";
import { Ph } from "@/components/Ph";

export const metadata: Metadata = { title: "How I lead", description: "My operating manual, in six principles." };

const principles = [
  ["I", "Write it down first", "Big changes start as an RFC. Writing forces clarity, gives quiet people a voice and leaves a record."],
  ["II", "Outcomes over output", "I tie work to a number the business cares about, then report it honestly."],
  ["III", "Make other teams faster", "Shared components, packages and PRs in other teams' code. Leverage beats heroics."],
  ["IV", "Automate the boring parts", "If a task repeats, it gets a script, a skill or an agent. People should spend time on judgment."],
  ["V", "Async by default", "Clear tickets, recorded demos and written decisions, so a team from Lagos to Berlin never waits."],
  ["VI", "High trust, high bar", "I give context and room, not instructions, and expect tests, demos and ownership back."],
];

export default function Lead() {
  return (
    <>
      <section className="w narrow page-hero">
        <p className="k red">How I lead</p>
        <h1 className="ser display">My operating manual, <em>in six principles</em>.</h1>
        <p className="lede">
          I&apos;ve led a team of 7 as a co-founder and now set technical direction across teams without a manager title.
          This is how I work, so you know what to expect.
        </p>
      </section>
      <section className="w" style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "0 48px" }}>
        {principles.map(([n, t, d]) => (
          <div key={n} style={{ borderTop: "1px solid var(--ink)", padding: "28px 0", display: "flex", gap: 20 }}>
            <span className="ser red" style={{ fontSize: 40, lineHeight: 1, flex: "0 0 64px", fontStyle: "italic" }}>{n}</span>
            <div>
              <h2 className="ser" style={{ margin: "0 0 6px", fontSize: 28, fontWeight: 400 }}>{t}</h2>
              <p style={{ margin: 0, color: "var(--ink-2)" }}>{d}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="band section">
        <div className="w" style={{ paddingTop: 64, paddingBottom: 64, display: "flex", flexWrap: "wrap", gap: 56 }}>
          <div style={{ flex: "1 1 420px" }}>
            <p className="k">Operating rhythm</p>
            <h2 className="ser" style={{ margin: "10px 0 20px", fontSize: 40, fontWeight: 400 }}>A normal week with me</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <li>Weekly 1:1s about growth, not status <Ph>[confirm]</Ph></li>
              <li>Written updates instead of status meetings</li>
              <li>RFC reviews with a decision date</li>
              <li>Demo-first PRs: every change shows itself working</li>
              <li>Monthly look-back on the metrics we said we&apos;d move</li>
            </ul>
          </div>
          <div style={{ flex: "1 1 420px" }}>
            <p className="k">AI on the team</p>
            <h2 className="ser" style={{ margin: "10px 0 20px", fontSize: 40, fontWeight: 400 }}>How I bring AI into a team</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <li>Start with one painful workflow, not a tool rollout</li>
              <li>Agents get real context: tickets, errors, analytics</li>
              <li>AI reviews against acceptance criteria; humans own the merge</li>
              <li>Measure before and after, and drop what doesn&apos;t help</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="w section" style={{ maxWidth: 900, textAlign: "center", display: "flex", flexDirection: "column", gap: 16 }}>
        <p className="k">In their words</p>
        <blockquote className="ser" style={{ margin: 0, fontSize: "clamp(28px,3.4vw,38px)", lineHeight: 1.25, fontStyle: "italic" }}>
          <Ph>“A quote from a teammate or manager about how you lead.”</Ph>
        </blockquote>
        <span className="muted">Name, role, company</span>
      </section>
    </>
  );
}
