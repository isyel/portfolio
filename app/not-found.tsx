import Link from "next/link";

export default function NotFound() {
  return (
    <section className="w narrow page-hero">
      <p className="k red">404</p>
      <h1 className="ser display">This page took a <em>wrong turn</em>.</h1>
      <p className="lede">Try the <Link href="/writing">essays</Link> or the <Link href="/case-studies">case studies</Link> instead.</p>
    </section>
  );
}
