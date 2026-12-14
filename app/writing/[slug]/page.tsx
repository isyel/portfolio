import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAll, getOne } from "@/lib/content";
import { Mdx } from "@/components/mdx";
import { Newsletter } from "@/components/Newsletter";
import { site } from "@/site.config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAll("writing").map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getOne("writing", (await params).slug);
  return e
    ? { title: e.title, description: e.summary, openGraph: { type: "article", title: e.title, description: e.summary, publishedTime: e.date } }
    : {};
}

export default async function Essay({ params }: Props) {
  const { slug } = await params;
  const e = getOne("writing", slug);
  if (!e) notFound();
  const url = `${site.url}/writing/${e.slug}`;
  const related = getAll("writing").filter((x) => x.slug !== e.slug).slice(0, 2);
  const date = e.date ? new Date(e.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  return (
    <>
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px 0", display: "flex", flexDirection: "column", gap: 24 }}>
        <Link href="/writing" style={{ fontSize: 15 }}>← All essays</Link>
        <p className="k red" style={{ textAlign: "center" }}>
          {e.number} · {e.category} · {e.readingTime} read{e.draft && <span className="badge">Draft</span>}
        </p>
        <h1 className="ser display" style={{ fontSize: "clamp(40px,6vw,64px)", lineHeight: 1.02, textAlign: "center" }}>{e.title}</h1>
        <p className="lede" style={{ textAlign: "center", margin: "0 auto" }}>{e.summary}</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "16px 0", borderTop: "1px solid var(--ink)", borderBottom: "1px solid var(--rule)", fontSize: 14 }}>
          <span><b>Israel Chukwuemeka</b>{date && ` · ${date}`}</span>
        </div>
        <div className="prose prose-serif dropcap">
          <Mdx source={e.body} />
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 14 }}>
          <span className="muted">Share</span>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
          <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(e.title)}`}>X</a>
        </div>
      </article>
      <Newsletter />
      {related.length > 0 && (
        <section className="w essay-grid" style={{ marginTop: 72 }}>
          <p className="k" style={{ gridColumn: "1 / -1" }}>Read next</p>
          {related.map((r) => (
            <Link key={r.slug} href={`/writing/${r.slug}`} className="essay-card">
              <span className="k red">{r.number} · {r.category}</span>
              <span className="ser" style={{ fontSize: 28, lineHeight: 1.15 }}>{r.title}</span>
              <span className="muted" style={{ fontSize: 15 }}>{r.summary}</span>
            </Link>
          ))}
        </section>
      )}
    </>
  );
}
