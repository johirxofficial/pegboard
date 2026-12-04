# Pegboard

**One drawer for every app.**

Pegboard is a small, installable launcher for the social web. Every social app sits in one drawer. Tap an icon and it opens in a new tab. There is no feed, no account and no tracking — just the front doors.

[Open the live app](https://johirxofficial.github.io/pegboard/) · [Report an issue](https://github.com/johirxofficial/pegboard/issues)

![Pegboard in light theme](docs/preview-light.png)

A dark theme is built in: [see the dark preview](docs/preview-dark.png).

## What's inside

- 38 apps across social, chat, video, music and work.
- Search by name or alias (`fb`, `insta`, `yt`). Press `/` to focus the field, `Esc` to clear it.
- Category filters, plus a pinned rail for the four apps you open most.
- Light and dark themes. Your choice is remembered locally.
- Installable PWA: it opens in its own window, like an app.
- Online-first by design. Nothing is cached, so you never see a stale build.
- A single static page with no runtime dependencies. Fork it, host it anywhere.

## Install it

1. Open the [live app](https://johirxofficial.github.io/pegboard/) in a supported browser.
2. Install it:
   - **Chrome or Edge on desktop:** click **Install** in the top bar, or use the install icon in the address bar.
   - **Android:** open the browser menu and choose **Install app**.
   - **iPhone or iPad:** open the page in Safari, tap **Share**, then **Add to Home Screen**.
3. Pegboard gets its own icon and opens without browser chrome.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer. There is nothing to install.

```bash
git clone https://github.com/johirxofficial/pegboard.git
cd pegboard
npm start
```

Open `http://127.0.0.1:8080/`. The included server is a zero-dependency static file server; you can also serve the folder with any web server.

## Make it yours

All content lives in [`js/apps.js`](js/apps.js). No build step is required.

```js
{
  id: "mastodon",
  name: "Mastodon",
  icon: "mastodon",       // Simple Icons slug
  color: "#6364FF",       // tile colour
  cat: "social",          // social | chat | video | music | work
  url: "https://mastodon.social"
}
```

- **Add or remove apps:** edit the `APPS` array. The grid and counts update automatically.
- **Logo tint:** tiles assume a white logo. Light marks such as Snapchat set `tint: "#111111"`.
- **Search aliases:** add entries to `ALIASES` so shortcuts like `twitter` still find X.
- **Pinned apps:** change the `DOCK` ids.
- **Categories:** edit `CATEGORIES`.
- **Download fresh logos:** `npm run icons` fetches every mark from [Simple Icons](https://simpleicons.org/) into `icons/brand/`. `imo.svg` is hand-made and kept as-is.
- **Regenerate the PWA icons:** `npm run icons:pwa`.
- **Refetch the webfonts:** `npm run fonts`.

### Structure

```
index.html               markup
css/style.css            design system and layout
js/apps.js               the drawer's contents
js/app.js                search, filters, theme, install, clock
sw.js                    install-only service worker (no caching)
manifest.webmanifest     PWA manifest
icons/                   app icon, favicon, brand marks
fonts/                   self-hosted woff2 files and licences
scripts/                 dev scripts (icons, fonts, static server)
docs/                    preview screenshots
```

### Deploy

The site is plain HTML, CSS and JavaScript, so any static host works. This repo deploys to GitHub Pages from `main` with the workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Design notes

Pegboard is built with the [unslop](https://github.com/heydamir/unslop) method: find the slop, choose a direction from the product, then fix spacing, colour, icons, copy, type, layout, details and motion in that order.

The direction is a well-kept workshop pegboard. Warm paper, ink, a single rust accent, punched holes and label-maker monospace. An app wall is naturally colourful, so the shell stays quiet; the brand marks do the talking. There are no gradient fills, glows, glass surfaces, emoji labels or shouty copy.

If you contribute UI, keep the rules:

- four-pixel spacing scale;
- sentence case, no exclamation marks;
- one accent colour, used sparingly;
- one icon style, line icons at 1.6px;
- respect `prefers-reduced-motion`;
- test both themes and a 360px-wide viewport.

## Credits

- Design method: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, licensed CC BY 4.0.
- Brand marks: [Simple Icons](https://simpleicons.org/), CC0 1.0.
- Typefaces: Space Grotesk and IBM Plex Mono, SIL Open Font License 1.1. Licence texts are in [`fonts/`](fonts/).

## Trademarks

All product names, logos and brands are the property of their respective owners. They are used here only to identify the services they represent. Pegboard is not affiliated with, endorsed by or sponsored by any of those companies.

## License

[MIT](LICENSE) © johirxofficial
