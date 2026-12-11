# Farrajo Investments

A newspaper-style blog built with [Astro](https://astro.build). Posts are Markdown files;
search is [Pagefind](https://pagefind.app); comments are [Giscus](https://giscus.app).

## Run it on your computer

```bash
npm install
npm run dev        # live-reloading preview at http://localhost:4321 (search not available here)
npm run build      # builds the site into dist/ and creates the search index
npm run preview    # serve the built site, search included
```

## Write a post

Create a file in `src/content/posts/`, e.g. `my-new-post.md`. The file name becomes the URL
(`/posts/my-new-post/`).

```markdown
---
title: "Your Headline Here"
subheading: "One sentence that appears under the headline on cards and the post."
date: 2026-12-15
tags: [investing, markets]   # the first tag is shown as the green label above the headline
draft: false                 # true = only visible in `npm run dev`
pinned: false                # true = keep as the big lead story on the home page
---

Your post, in Markdown.
```

Images: put them in `public/images/` and use `![Description](/images/photo.jpg)`.

## Change the design

| What | Where |
| --- | --- |
| Colors (light & dark), fonts, widths | `src/styles/theme.css` |
| Site name, tagline, author, comment settings | `src/consts.ts` |
| Masthead and navigation | `src/components/Header.astro` |
| Desk logo | `src/components/Logo.astro` (favicon: `public/favicon.svg`) |
| Home page layout | `src/pages/index.astro` |
| Post page layout | `src/layouts/PostLayout.astro` |
| About page text | `src/pages/about.astro` |

## Turn on comments (Giscus)

1. Push this project to a **public** GitHub repository.
2. In the repo: **Settings → General → Features → Discussions** — turn it on.
3. Install the Giscus app: https://github.com/apps/giscus (choose this repo).
4. Go to https://giscus.app, enter the repo, pick the **Announcements**-type category
   (or create one called "Comments"), and copy the `data-repo-id` and `data-category-id` values.
5. Paste them into `GISCUS` in `src/consts.ts` and push.

Readers sign in with GitHub to comment; comments are stored as GitHub Discussions.

## Put it online (Netlify)

1. Sign in at https://app.netlify.com with GitHub.
2. **Add new site → Import an existing project →** pick this repo.
3. The settings are read from `netlify.toml` — just click **Deploy**.
4. Update `site` in `astro.config.mjs` to your live address.

Every push to `main` redeploys automatically. Cloudflare Pages works too:
build command `npm run build`, output directory `dist`.
