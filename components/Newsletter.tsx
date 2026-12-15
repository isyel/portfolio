import { site } from "@/site.config";

export function Newsletter() {
  return (
    <section className="newsletter" id="newsletter">
      <div className="w newsletter-inner">
        <div style={{ flex: "1 1 460px" }}>
          <p className="k" style={{ color: "var(--paper-2)" }}>The newsletter</p>
          <h2 className="ser" style={{ margin: "10px 0 8px", fontSize: "clamp(34px,4vw,48px)", fontWeight: 400, lineHeight: 1.05 }}>
            {site.newsletter.name}
          </h2>
          <p style={{ margin: 0, fontSize: 18 }}>One tested idea every other week on AI, emerging tech and better ways to work. New essays are shared on LinkedIn and X first.</p>
        </div>
        {site.newsletter.action ? (
          <form className="news-form" action={site.newsletter.action} method="post">
            <label htmlFor="news-email" className="sr-only">Email address</label>
            <input id="news-email" name="email" type="email" required placeholder="you@company.com" />
            <button type="submit">Subscribe</button>
          </form>
        ) : (
          // Until a newsletter tool is set up, point readers to where new essays are shared.
          <div className="news-follow">
            <a href={site.linkedin}>Follow on LinkedIn</a>
            <a href={`https://x.com/${site.xHandle}`}>Follow on X</a>
            <a href="/feed.xml">RSS</a>
          </div>
        )}
      </div>
    </section>
  );
}
