import Link from "next/link";
import { getAll, roman } from "@/lib/content";
import { Rich } from "@/components/Ph";
import { Newsletter } from "@/components/Newsletter";
import { Portrait } from "@/components/Portrait";

export default function Home() {
  const essays = getAll("writing");
  const [featured, ...rest] = essays;
  const work = getAll("case-studies").slice(0, 3);
  return (
    <>
      <section className="w page-hero" style={{ flexDirection: "row", flexWrap: "wrap", gap: 48, alignItems: "flex-end" }}>
        <div style={{ flex: "3 1 600px", display: "flex", flexDirection: "column", gap: 28 }}>
          <p className="k">Staff Engineer · Engineering leader · Writer</p>
          <h1 className="ser display display-xl">
            Building the <em>AI-native</em> way of working.
          </h1>
          <p className="lede" style={{ maxWidth: 620 }}>
            I&apos;m Israel. I set technical direction across teams at 360dialog, turn leaky funnels into revenue, and
            write every other week about how AI is changing the way we build.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
            {featured && <Link className="btn" href={`/writing/${featured.slug}`}>Read the latest essay</Link>}
            <Link href="/case-studies" style={{ fontWeight: 500 }}>See the case studies →</Link>
          </div>
        </div>
        <Portrait style={{ flex: "1 1 280px", maxWidth: 360 }} />
      </section>

      <section className="w" style={{ marginTop: 80 }}>
        <div className="strip">
          <div><span className="ser num">3<small>×</small></span><p>Onboarding completion, 11% → 34%</p></div>
          <div><span className="ser num">97<small>%</small></span><p>Invoice payment success after the billing rebuild</p></div>
          <div><span className="ser num">&lt;2<small>%</small></span><p>Refund rate, down from 12%</p></div>
        </div>
      </section>

      {featured && (
        <section className="w section" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
            <h2 className="ser h2">Latest essays</h2>
            <Link href="/writing">All essays →</Link>
          </div>
          <Link href={`/writing/${featured.slug}`} className="feature">
            <div className="feature-art">
              <span className="k" style={{ color: "var(--paper)" }}>Featured essay</span>
              <span className="ser">{featured.art.map((line) => <span key={line} style={{ display: "block" }}>{line}</span>)}</span>
            </div>
            <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
              <span className="k red">{featured.category} · {featured.readingTime}{featured.draft && <span className="badge">Draft</span>}</span>
              <span className="ser" style={{ fontSize: "clamp(28px,3.4vw,38px)", lineHeight: 1.1 }}>{featured.title}</span>
              <span style={{ color: "var(--ink-2)" }}>{featured.summary}</span>
            </div>
          </Link>
          {rest.length > 0 && (
            <div className="essay-grid">
              {rest.slice(0, 3).map((e) => (
                <Link key={e.slug} href={`/writing/${e.slug}`} className="essay-card">
                  <span className="k red">{e.number} · {e.category}</span>
                  <span className="ser" style={{ fontSize: 26, lineHeight: 1.2 }}>{e.title}</span>
                  <span className="muted" style={{ fontSize: 15 }}>{e.summary}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="w section">
        <h2 className="ser h2" style={{ marginBottom: 20 }}>Selected work</h2>
        {work.map((c, i) => (
          <Link key={c.slug} href={`/case-studies/${c.slug}`} className="row">
            <span className="ser row-num">{roman[i]}</span>
            <span className="ser row-title" style={{ flex: "1 1 520px" }}>{c.title}</span>
            <span className="row-meta" style={{ fontWeight: 400, color: "var(--ink-2)" }}><Rich text={c.result} /></span>
          </Link>
        ))}
        <div className="rule-end" />
      </section>

      <Newsletter />
    </>
  );
}
