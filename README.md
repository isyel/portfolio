# Israel Chukwuemeka: personal site

Personal site and essays, built with Next.js (App Router) and MDX. Editorial design: Fraunces + Inter, paper, ink and brick red.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | Where |
| --- | --- |
| Links, email, Calendly, newsletter, domain | `site.config.ts` |
| Essays | `content/writing/*.mdx` |
| Case studies | `content/case-studies/*.mdx` |
| Pages | `app/` (home, writing, case-studies, how-i-lead, now, about, hire-me) |
| Design tokens and styles | `app/globals.css` |
| CV download | `public/cv.pdf` |

## Writing a new essay

Add `content/writing/my-essay.mdx`:

```mdx
---
title: My essay title
summary: One sentence that sells it.
category: AI & engineering
number: No. 02
date: "2027-01-04"
draft: false
art: ["Big words for", "the featured card."]
---

Body in Markdown. You can use <Pullquote>, <Stats>/<Stat> and <Ph> for placeholders.
```

## Before launch

- Fill the TODOs in `site.config.ts` (domain, email, Calendly, X handle, newsletter form action).
- Search for `<Ph>` and `[` placeholders in `content/` and `app/` and replace them with confirmed facts.
- Add a portrait. (To update the CV, replace `public/cv.pdf` and `cvUpdated` in `site.config.ts`.)
- Set `showDrafts: false` to hide drafts.
