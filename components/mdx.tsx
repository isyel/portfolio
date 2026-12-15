import { MDXRemote } from "next-mdx-remote/rsc";
import { Ph } from "./Ph";

function Stat({ value, label }: { value: React.ReactNode; label: React.ReactNode }) {
  return (
    <div className="stat">
      <span className="ser stat-value">{value}</span>
      <p>{label}</p>
    </div>
  );
}
function Stats({ children }: { children: React.ReactNode }) {
  return <div className="stats">{children}</div>;
}
function Pullquote({ children }: { children: React.ReactNode }) {
  return <blockquote className="ser pullquote">{children}</blockquote>;
}
function Picture({ label }: { label: string }) {
  return <div className="picture-slot">{label}</div>;
}

const components = { Ph, Stat, Stats, Pullquote, Picture };

export function Mdx({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
