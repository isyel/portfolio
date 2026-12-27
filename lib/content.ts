import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { site } from "@/site.config";

export type Kind = "writing" | "case-studies";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  draft: boolean;
  order: number;
  // case studies
  company?: string;
  result?: string;
  role?: string;
  team?: string;
  year?: string;
  // essays
  number?: string;
  readingTime?: string;
  pullquote?: string;
  art: string[]; // big lines on the featured card, one string per line
  body: string;
};

const root = path.join(process.cwd(), "content");

export function getAll(kind: Kind): Entry[] {
  const dir = path.join(root, kind);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const words = content.split(/\s+/).length;
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        summary: data.summary ?? "",
        date: data.date ? String(data.date) : "",
        category: data.category ?? "",
        draft: Boolean(data.draft),
        order: data.order ?? 99,
        company: data.company,
        result: data.result,
        role: data.role,
        team: data.team,
        year: data.year,
        number: data.number,
        readingTime: data.readingTime ?? `${Math.max(1, Math.round(words / 220))} min`,
        pullquote: data.pullquote,
        art: data.art ?? [data.category ?? ""],
        body: content,
      } as Entry;
    })
    .filter((e) => site.showDrafts || !e.draft)
    .sort((a, b) =>
      kind === "writing" ? b.date.localeCompare(a.date) || (a.number ?? "").localeCompare(b.number ?? "") : a.order - b.order
    );
}

export function getOne(kind: Kind, slug: string) {
  return getAll(kind).find((e) => e.slug === slug);
}

export const roman = ["i.", "ii.", "iii.", "iv.", "v.", "vi.", "vii.", "viii.", "ix.", "x."];
