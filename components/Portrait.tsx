import { site } from "@/site.config";

export function Portrait({ style }: { style?: React.CSSProperties }) {
  if (site.portrait) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={site.portrait} alt={`Portrait of ${site.name}`} className="portrait-img" style={style} />
    );
  }
  return (
    <div className="monogram" style={style} aria-hidden="true">
      <span className="k">{site.location} · Remote</span>
      <span className="ser monogram-letters">IC</span>
      <span className="k">Staff Engineer · Writer</span>
    </div>
  );
}
