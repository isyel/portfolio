import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAll, getOne, roman } from "@/lib/content";
import { Mdx } from "@/components/mdx";
import { Rich } from "@/components/Ph";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAll("case-studies").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getOne("case-studies", (await params).slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const all = getAll("case-studies");
  const i = all.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = all[i];
  const next = all[(i + 1) % all.length];
  return (
    <>
      <section className="w narrow page-hero" style={{ gap: 24 }}>
        <Link href="/case-studies" style={{ fontSize: 15 }}>← All case studies</Link>
        <p className="k red">Case study {roman[i]} · {c.company}</p>
        <h1 className="ser display" style={{ fontSize: "clamp(44px,6vw,76px)" }}>{c.title}</h1>
        <p className="lede">{c.summary}</p>
      </section>
      <section className="w cs-layout">
        <aside className="cs-aside">
          <div><p className="k" style={{ fontSize: 11 }}>Role</p><p><Rich text={c.role} /></p></div>
          <div><p className="k" style={{ fontSize: 11 }}>Team</p><p><Rich text={c.team} /></p></div>
          <div><p className="k" style={{ fontSize: 11 }}>Year</p><p>{c.year || <span className="ph">[confirm]</span>}</p></div>
          <div><p className="k" style={{ fontSize: 11 }}>Outcome</p><p><Rich text={c.result} /></p></div>
        </aside>
        <article className="cs-body prose dropcap">
          <Mdx source={c.body} />
        </article>
      </section>
      {next && next.slug !== c.slug && (
        <section className="w" style={{ marginTop: 72 }}>
          <Link href={`/case-studies/${next.slug}`} className="row">
            <span className="k" style={{ flex: "0 0 160px" }}>Next case study</span>
            <span className="ser row-title" style={{ flex: "1 1 520px" }}>{next.title} →</span>
          </Link>
          <div className="rule-end" />
        </section>
      )}
    </>
  );
}
