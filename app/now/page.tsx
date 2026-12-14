import Link from "next/link";
import type { Metadata } from "next";
import { Ph } from "@/components/Ph";

export const metadata: Metadata = { title: "Now", description: "What I'm focused on right now." };

// Update this page once a month.
const updated = "14 December 2026";

export default function Now() {
  const rows: [string, React.ReactNode][] = [
    ["Work", "Moving into a Staff Engineer scope at 360dialog: cross-team RFCs, the shared component library, and our AI-assisted delivery workflow."],
    ["Building", "This site, rebuilt around case studies and essays. Next: an agent that turns my week's work into draft posts."],
    ["Writing", <>An essay every other week on AI-native engineering. <Link href="/writing">Read the latest</Link>.</>],
    ["Creating", <>A small Lagos-inspired exploration game, and an AI animation studio with my co-founder. <Ph>[keep or remove]</Ph></>],
    ["Reading", <Ph>[What you are reading or studying this month]</Ph>],
    ["Open to", <>Remote Staff Engineer and Engineering Manager roles. <Link href="/hire-me">Let&apos;s talk</Link>.</>],
  ];
  return (
    <>
      <section className="w page-hero" style={{ maxWidth: 900 }}>
        <p className="k red">Now · updated {updated}</p>
        <h1 className="ser display">What I&apos;m focused on <em>right now</em>.</h1>
        <p className="lede">A snapshot of my month, updated monthly, in the spirit of the <a href="https://nownownow.com/about">now page</a> movement.</p>
      </section>
      <section className="w" style={{ marginTop: 48, maxWidth: 900 }}>
        {rows.map(([label, body]) => (
          <div key={label} className="line-row">
            <span className="ser line-label">{label}</span>
            <p className="line-body">{body}</p>
          </div>
        ))}
        <div className="rule-end" />
      </section>
    </>
  );
}
