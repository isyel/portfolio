import Link from "next/link";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="w footer">
      <div className="footer-inner">
        <span className="ser" style={{ fontSize: 20, color: "var(--ink)" }}>
          Israel Chukwuemeka.
        </span>
        <span className="footer-links">
          <a href={site.linkedin}>LinkedIn</a>
          {site.xHandle && <a href={`https://x.com/${site.xHandle}`}>X</a>}
          <a href={site.github}>GitHub</a>
          <a href="/feed.xml">RSS</a>
          <Link href="/hire-me">CV</Link>
        </span>
      </div>
    </footer>
  );
}
