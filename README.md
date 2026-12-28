# Bryan Le: portfolio

A personal portfolio built with Next.js and plain CSS. It builds to static files, so any host can serve it.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out
```

## Make it yours

- **Words, projects, links:** everything is in `content/site.ts`. The current content is placeholder text.
- **Languages:** words are written in pairs, `l("English", "Tiếng Việt")`. The VI / EN button switches between them and remembers the choice.
- **Contact:** set `email` and `phone` under `site`; the email, phone, Zalo and WhatsApp links use them.
- **Case study screens:** each screenshot and clip is listed once in `content/screens.ts`, with the boxes and close-ups drawn over it.
- **Pictures:** put files in `public/` and set `image` on the project or photo. Until then a drawn cover is shown.
- **Logo:** `public/brand/` holds the wordmark (gold and white) and the mark. `app/icon.svg` is the favicon and `app/opengraph-image.png` is the picture shown when the link is shared.
- **Colours and fonts:** the variables at the top of `app/globals.css`. The primary colour is `--primary: #d7b67d`. Text uses the darker `--primary-text`, because the primary is too light to read at small sizes.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Work, a two-column project grid |
| `/projects/[slug]/` | Case study with a table of contents |
| `/notes/` | Note wall. Visitor notes are saved in their own browser only |
| `/about/` | Bio, experience and photos |

The star icon opens a panel of ready-made questions and answers, also set in `content/site.ts`.

## Deploy

On Vercel, import the repository and keep the default settings. On other hosts, run `npm run build` and serve `out/`.
