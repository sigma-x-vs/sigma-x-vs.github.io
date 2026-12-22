# Portfolio

The website of Vishal Sonwane, AI Engineer. Next.js (App Router), Tailwind CSS and Motion, built into plain files for GitHub Pages.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev      # http://localhost:3000, updates while you edit
npm run check    # type check
npm run build    # writes the finished site to out/
```

## Change the text

All text and numbers are in `src/data`. The components only draw them.

| File | What it holds |
|---|---|
| `profile.ts` | Name, tagline, status line, links, the `whoami.json` card and the four counters |
| `pipeline.ts` | The five layers of the agent graph |
| `projects.ts` | Project cards, their numbers and links |
| `experience.ts` | Work, awards and education |
| `stack.ts` | Skills by group |
| `cases.json` | The Threeway demo. Do not edit: see below |

- **Job status:** change `status` in `profile.ts`, or make it empty to hide the line.
- **Resume:** replace the PDF in `public/`. This site is public, so use a copy without a phone number.
- **Colours and fonts:** `src/app/globals.css` and `src/app/layout.tsx`.

## Threeway demo data

The demo shows saved output of the real [Threeway](https://github.com/sigma-x-vs/threeway) code. To make it again, with Threeway in the
folder beside this one and `pydantic` and `pypdf` installed:

```
python tools/make_cases.py ../threeway
```

It stops if a decision is not the expected one.

## Preview image

`tools/social.html` is the source of the picture shown when the link is shared. Open it in a 1200 x 630 window and save a screenshot as
`src/app/opengraph-image.png`. With `?icon` in a 180 x 180 window, it gives `src/app/apple-icon.png`.

## Publish

1. Create a public repository named `sigma-x-vs.github.io` and push this folder to `main`.
2. In the repository, open Settings, then Pages, and set Source to **GitHub Actions**.
3. Run the workflow "Deploy to GitHub Pages" from the Actions tab if it did not start by itself.

Every later push to `main` publishes again.

## Motion

Animations follow the visitor's reduced-motion setting. The footer and the command palette (Ctrl K) can also turn them on or off.
