# vithursant.com

Personal site of Vithursan Thangarasa. Built with [Astro](https://astro.build) and published to GitHub Pages.

All content lives in data files and Markdown. You never need to edit a layout to add a paper, a job or an article.

## Run it locally

Requires Node 22 LTS (22.24 or newer).

```bash
npm install
```

```bash
npm run dev
```

The site is then at http://localhost:4321 and reloads as you edit.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local server with live reload |
| `npm run build` | Optimizes images, then builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run check:links` | Checks every internal link and anchor in `dist/` |

## Where things are

```
src/
  consts.ts            Name, bio line, navigation, social links, topic labels
  data/
    publications.yaml  Every paper (see below)
    people.yaml        Optional profile links for co-authors
    experience.yaml    Jobs and roles
    education.yaml     Degrees
    honours.yaml       Awards and patents
    research.yaml      Research areas shown on Home and Research
    projects.yaml      Open-source projects on the Code page
    milestones.yaml    Milestones on the home page
    press.yaml         Launches, coverage and talks on the Press page
    elsewhere.yaml     Articles published on other sites (Writing page)
  content/writing/     Articles, one Markdown file each
  pages/               One file per page (layout only, no content)
  components/          Header, footer, publication row
  layouts/Base.astro   HTML head, SEO tags, fonts
  styles/global.css    Design tokens and all styling
public/                Files served as they are (images, favicon, CNAME)
```

The home page introduction is written in `src/pages/index.astro`, and each page's heading and intro sentence are at the top of its file in `src/pages/`.

## Add a publication

Add an entry to `src/data/publications.yaml`. Order in the file does not matter; the site sorts by `date`.

```yaml
- id: my-paper                 # used in the URL: /publications/#my-paper
  title: "Paper title"
  authors: ["First Author", "Vithursan Thangarasa", "Last Author"]
  equalContribution: ["First Author", "Vithursan Thangarasa"]   # optional, adds *
  year: 2027
  date: "2027-07"              # YYYY-MM, for ordering within a year
  venue: "International Conference on Machine Learning"
  venueShort: "ICML"           # shown in brackets and used by the venue filter
  venueNote: "Findings"        # optional
  type: conference             # conference | workshop | preprint | report | thesis
  topics: [compression, speculative-decoding]
  selected: true               # optional, features it on Home and at the top of Publications
  note: "Earlier version of the ICML 2027 paper."   # optional
  summary: "One sentence on what the paper does."   # optional
  links:
    paper: "https://..."       # also: arxiv, code, docs, project, poster, slides, video, workshop, post
  bibtex: |
    @inproceedings{key,
      title={...},
      ...
    }
```

- Your name is emphasized automatically wherever it matches `SITE.name` in `src/consts.ts`.
- Topic keys and their labels are in `TOPICS` in `src/consts.ts`. Add a new key there before using it.
- To link a co-author's name, add them to `src/data/people.yaml`.
- When a preprint is accepted, change `type`, `venue` and `venueShort`, and add a `paper` link.

## Edit experience, education and honours

`src/data/experience.yaml` lists organisations, newest first, each with one or more roles:

```yaml
- id: acme
  org: Acme
  url: https://acme.example
  location: City, Country      # optional
  logo: acme                   # optional, a file in public/images/logos/
  current: true                # shows "Present" on the first role
  roles:
    - title: Job title
      start: Jan 2027
      end: ""                  # empty for a current role
      summary: One or two sentences.
      highlights:
        - "A specific contribution."
```

The Experience page shows every role on one timeline, sorted by start date, so the order in the file does not matter.

Each organisation can have a `logo`. To add one, convert any logo file (SVG or PNG) to the site's black-and-white style:

```bash
node scripts/make-logo.mjs path/to/logo.svg acme
```

That writes `public/images/logos/acme.png`; then set `logo: acme` on the organisation. Without a logo the timeline shows the organisation's initial. For a wide logo with a small symbol on the left, add `--crop-left=0.3` to keep only the symbol.

`education.yaml` and `honours.yaml` work the same way. The honours section disappears if the file has no entries.

To offer a PDF of your CV, save it as `public/cv.pdf` and set `cvPdf: '/cv.pdf'` in `src/consts.ts`. A download link then appears on the Experience page. That page also has a print stylesheet, so printing it gives a clean CV.

Lines marked `# TODO(confirm)` in the data files are details that still need checking.

## Publish an article

Create `src/content/writing/my-article.md`. The file name becomes the URL (`/my-article/`).

```markdown
---
title: "Article title"
description: "One sentence, shown under the title and in search results."
pubDate: 2027-01-15
tags: [inference, hardware]
draft: false        # true hides it from the site and the feed
---

Text in Markdown. Use `## Headings` to get a table of contents
(shown when an article has three or more).

Inline math $E = mc^2$ and display math:

$$
\mathcal{L} = \sum_i \ell(x_i)
$$

![Describe the figure](/images/my-figure.png)
```

- Code blocks use fenced Markdown with a language name, for example ```` ```python ````.
- Put images in `public/images/`. The build writes a WebP copy next to each large image and serves that automatically.
- Reading time, the RSS feed (`/feed.xml`) and the sitemap update on their own.

## Projects on the Code page

Projects live in `src/data/projects.yaml`. For any project whose `repo` is on GitHub, the build reads its current star and fork counts from GitHub, so the numbers refresh every time the site is deployed. The `stars` and `forks` values in the file are only a fallback for when GitHub can't be reached.

## Add a launch, article or talk

The Press page is built from `src/data/press.yaml`. Entries are sorted by `date`, newest first.

```yaml
- id: my-launch
  section: launch              # launch | coverage | talk
  date: "2027-03-01"           # YYYY-MM-DD
  title: "Model name on Platform"
  speed: "2,000 tokens/s"      # launches only, shown on the right
  note: "One sentence of context."        # optional
  source: "Publication or event"          # coverage and talks
  links:
    - { label: "Announcement", url: "https://..." }
```

For coverage and talks, the first link is the one the title points to.

Articles you wrote for another site go in `src/data/elsewhere.yaml` (`date`, `title`, `outlet`, `note`, `url`, and optionally `publication` to link a related paper). They appear on the Writing page under your own posts.

## Change the design

The design follows the Swiss (International Typographic) style: one neo-grotesque typeface, a 12-column grid, an 8px spacing scale and greys only. All of it is set by CSS variables at the top of `src/styles/global.css`:

- **Type:** Geist for everything and Geist Mono for dates, venues and labels, both self-hosted. The size scale is `--text-xs` to `--text-3xl`.
- **Grid:** 12 columns. Section labels take columns 1–3 and content takes columns 4–12 on every page (`.band`, `.page-head`, `.hero`).
- **Spacing:** `--s-1` to `--s-9`, in steps of 8px with a 4px half step.
- **Colour:** `--bg`, `--fg`, `--muted`, `--meta`, `--line` and `--hover`, defined once for light and once for dark.
- **Motion:** `--fast` and `--slow` set every transition; reduced-motion preferences turn them off.

## Deploy

`.github/workflows/deploy.yml` builds and publishes the site on every push to `master`.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Until that is switched, GitHub keeps trying to build the repository with Jekyll and the new site will not appear.

The custom domain comes from `public/CNAME`.

## URLs kept from the old site

| Old URL | Now |
| --- | --- |
| `/publications/`, `/code/` | Same address |
| `/press/` | New page |
| `/cv/` | Redirects to `/experience/` |
| `/blog/` | Redirects to `/writing/` |
| `/<article-slug>/` | Same address |
| `/feed.xml`, `/sitemap.xml` | Same address |
| `/images/...` | Same address (original files are kept) |
