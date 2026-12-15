import { getAll } from "@/lib/content";
import { site } from "@/site.config";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = getAll("writing")
    .filter((e) => !e.draft)
    .map(
      (e) => `<item><title>${esc(e.title)}</title><link>${site.url}/writing/${e.slug}</link><guid>${site.url}/writing/${e.slug}</guid>${
        e.date ? `<pubDate>${new Date(e.date).toUTCString()}</pubDate>` : ""
      }<description>${esc(e.summary)}</description></item>`
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.tagline)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
