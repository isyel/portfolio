"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [open, setOpen] = useState(false);

  // Close the menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="w masthead">
      <div className="masthead-top">
        <Link href="/" className="logo" aria-label="Israel Chukwuemeka, home">
          <span className="ser logo-first">Israel</span>
          <span className="logo-last">Chukwuemeka</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "nav open" : "nav"}>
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
