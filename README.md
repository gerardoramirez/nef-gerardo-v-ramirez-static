# Student journal

A static journal for a high school student. It is a place to keep what he is practicing, what he is learning, and what he wants to try next. The site is meant to be reviewed at home before anything goes live.

There is no backend, no comments, no analytics, and no contact form. Pages are built from Markdown.

## Requirements

Node.js 22.23.4 or newer. This project includes a `.node-version` file for [fnm](https://github.com/Schniz/fnm). Astro will not start on older Node 22 releases.

## Run it locally

```bash
npm install
npm run dev
```

Open the address printed in the terminal, usually `http://localhost:4321/`.

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. `npm run preview` serves that folder. Do not upload `dist/` until the content is approved.

## Edit the homepage

The introduction, the public name, and the current goal live in [`src/content/profile/home.md`](src/content/profile/home.md).

- `name` is the name in the header. It is `[Name]` until you choose a public name.
- `goal` is the line under “Current goal.” It is `[COLLEGE MILESTONE]` until you confirm the milestone.
- The Markdown under the frontmatter is the introduction.
- Set `placeholder: false` when that introduction is actually his.

The About page reads the same name and goal. Its own wording is in [`src/content/profile/about.md`](src/content/profile/about.md).

## Add a journal entry

Create a new Markdown file in `src/content/journal/`. The file name becomes the URL: `first-concert.md` is served at `/journey/first-concert/`.

```yaml
---
title: "What the note is called"
date: 2026-12-05
summary: "One or two sentences for the timeline."
topics:
  - music
country: jp
kind: journal
status: draft
sample: false
---

Write the note here.
```

`topics` can be one or more of `music`, `golf`, `spiritual-life`, `neat-things`, and `general`. The same note shows up on Journey and on each matching interest page.

`kind` is `journal`, `goal`, `milestone`, or `reflection`.

`country` is optional. Use the same lowercase two-letter code as the country file. The note is then listed on that country page, so the story is written once.

Leave `status: draft` until the note is ready. A missing `status` is also treated as a draft. Drafts are not built into pages, the sitemap, or `dist/`.

The files whose titles start with “Sample:” are layout examples. They are not real events. Delete them, or set `status: draft`, before a public launch.

## Add a country and link it to a story

Create `src/content/countries/jp.md`:

```yaml
---
code: jp
name: Japan
summary: "A short description for the map list."
status: draft
sample: false
---

A short introduction can go here. Stories belong in journal entries.
```

`code` is the stable id. Use a lowercase [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code, such as `jp` or `mx`. The map uses that code to highlight the country.

On the journal entry, set `country: jp`. After both the country and the note are `published`, the note appears on Journey, on its topic page, and on `/travel/jp/`.

The Travel page lists the same countries in two places: the map and the text list under it. Both link to the country page. The list works with JavaScript turned off. Small countries also get a dot on the map, because the shape alone is hard to tap.

Until a country is published, Travel shows an empty state. The sample country in the repo is a draft on purpose.

## Add a photo

Approved photos go in `src/assets/approved/`. Originals stay in `private/photos/`, which is gitignored. Do not put originals, contact sheets, or unedited phone photos in `public/` or `src/assets/approved/`.

Before a photo is approved:

1. Copy it out of `private/photos/` and strip location metadata. GPS coordinates can show where and when it was taken.
2. Confirm you have permission to publish the photo if anyone else can be identified in it.
3. Write a real alt text and caption. Alt text describes what is visible. The caption is the line under the picture.

Install [ExifTool](https://exiftool.org/) if you do not have it (`brew install exiftool`), then remove GPS tags from the copy you plan to publish:

```bash
exiftool -gps:all= -xmp:geotag= -overwrite_original src/assets/approved/gate.jpg
exiftool -gps:all src/assets/approved/gate.jpg
```

The second command should print nothing. To remove the rest of the metadata as well, including camera and timestamp details:

```bash
exiftool -all= -overwrite_original src/assets/approved/gate.jpg
```

Reference the cleaned file from the country entry. The path is relative to the Markdown file:

```yaml
photos:
  - file: ../../assets/approved/gate.jpg
    alt: "Describe what a visitor can see in the photo."
    caption: "A short caption."
```

The site optimizes approved images at build time. A country with no photos shows an empty photo area instead of a broken image.

## Move content from draft to published

In the entry’s frontmatter, change:

```yaml
status: draft
```

to:

```yaml
status: published
```

Save the file and refresh the dev server, or run `npm run build` again. Only `published` entries are included in pages and in `sitemap.xml`.

Do not publish a note just to preview the layout. Use `npm run dev` and look at a sample, or temporarily publish a clearly labeled sample and set it back to `draft` before building the copy you would upload.

## What needs approval first

Leave these as placeholders until you decide they belong on the site:

- His public name, instead of `[Name]`
- The real college milestone, instead of `[COLLEGE MILESTONE]`
- Journal notes that describe real days
- Countries, dates, and photos from trips
- School names, venue names, and contact details
- Location or timing that could show a routine, such as a weekly practice place and time
- Identifiable photos of other people, which also need their permission
- Names of private experiences. Some of those are written down only in `private/editorial.md`. That file is gitignored. Do not copy it into the site, and do not force-add the `private/` folder to git.

Pages are marked `noindex` so an accidental upload is less likely to be indexed. There is no feed.

## Deploy, after the site is approved

The GitHub Pages workflow builds and deploys each push to `main`. It can also be run manually for `main` from the Actions tab. Its intended address is `https://gerardoramirez.github.io/nef-gerardo-v-ramirez-static/`.

Before enabling it:

1. Review the content for public release. The name and goal are placeholders and four sample notes are currently published. Replace them or set the sample notes to draft.
2. Confirm that GitHub Pages is available for this private repository under the account's plan. A Pages site can be public even when its repository is private; `noindex` does not prevent access.
3. Configure a branch protection rule or ruleset requiring pull request review before changes reach `main`. Without it, a direct push deploys without review.
4. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. Merge the reviewed workflow into `main` to start the first deployment; check the Actions tab for its result.

The workflow sets the project base path and public origin for links, canonical URLs, and the sitemap. Local builds still use root-relative links and omit canonical URLs. Update `SITE_BASE_PATH` and `PUBLIC_SITE_URL` in the workflow if the URL changes.

Pages retain the `noindex, nofollow` robots tag. Remove it in [`src/layouts/Base.astro`](src/layouts/Base.astro) only if you decide the approved site should appear in search results.

Do not add analytics, comment tools, or embedded widgets that track visitors unless you make that choice separately.
