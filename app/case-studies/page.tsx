import Link from "next/link";
import type { Metadata } from "next";
import { getAll, roman } from "@/lib/content";
import { Rich } from "@/components/Ph";

export const metadata: Metadata = { title: "Case studies", description: "Problems worth solving, and what changed after." };

// Shorter stories that don't have a full write-up yet.
const upcoming = [
  { title: "One monorepo and a component library for two teams", meta: "360dialog · Platform", result: "Used by 2 teams" },
  { title: "360dialog-connect-button: an RFC that became a package", meta: "360dialog · Developer experience", result: "Reused by Product and Docs" },
  { title: "Co-founding Ecagon: leading 7 people through a hard year", meta: "Ecagon · Leadership story", result: "Lessons, not metrics" },
];

export default function CaseStudies() {
  const items = getAll("case-studies");
  return (
    <>
      <section className="w narrow page-hero">
        <p className="k red">Selected work</p>
        <h1 className="ser display">Problems worth solving, <em>and what changed</em>.</h1>
        <p className="lede">
          Each case study follows the same shape: the problem, my role, the decisions and trade-offs, who I worked with,
          and the measurable outcome.
        </p>
      </section>
      <section className="w" style={{ marginTop: 56 }}>
        {items.map((c, i) => (
          <Link key={c.slug} href={`/case-studies/${c.slug}`} className="row">
            <span className="ser row-num">{roman[i]}</span>
            <span className="row-main">
              <span className="ser row-title">{c.title}{c.draft && <span className="badge">Draft</span>}</span>
              <span style={{ color: "var(--ink-2)", fontSize: 16 }}>{c.company} · {c.category}</span>
            </span>
            <span className="row-meta"><Rich text={c.result} /></span>
          </Link>
        ))}
        {upcoming.map((u, i) => (
          <div key={u.title} className="row" style={{ opacity: 0.75 }}>
            <span className="ser row-num">{roman[items.length + i]}</span>
            <span className="row-main">
              <span className="ser row-title">{u.title}</span>
              <span style={{ color: "var(--ink-2)", fontSize: 16 }}>{u.meta} · write-up coming soon</span>
            </span>
            <span className="row-meta">{u.result}</span>
          </div>
        ))}
        <div className="rule-end" />
      </section>
    </>
  );
}
