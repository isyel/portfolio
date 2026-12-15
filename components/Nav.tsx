"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/site.config";

const links = [
  { href: "/writing", label: "Essays" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/how-i-lead", label: "How I lead" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
];

export function Nav({ month }: { month: string }) {
  const path = usePathname();
  return (
    <header className="w masthead">
      <div className="masthead-top">
        <Link href="/" className="logo" aria-label="Israel Chukwuemeka, home">
          <span className="ser logo-first">Israel</span>
          <span className="logo-last">Chukwuemeka</span>
        </Link>
        <nav aria-label="Main" className="nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path?.startsWith(l.href) ? "active" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/hire-me" className="hire">
            Hire me →
          </Link>
        </nav>
      </div>
      <div className="masthead-sub">
        <span>{site.tagline}</span>
        <span>
          Issue {site.issue} · {month}
        </span>
      </div>
    </header>
  );
}
