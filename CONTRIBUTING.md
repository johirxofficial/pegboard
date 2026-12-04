# Contributing to Pegboard

Thanks for taking a look. Pegboard is deliberately small: one page, no framework, no build step. Contributions that keep it that way are the easiest to merge.

## Good first contributions

- Add a missing social app that has a usable web version.
- Fix a broken or outdated app URL.
- Improve keyboard access or screen-reader labels.
- Tighten spacing, type or contrast without changing the direction.
- Fix a bug in search, filters or theming.

## Adding an app

1. Add an entry to `APPS` in [`js/apps.js`](js/apps.js):

   ```js
   {
     id: "mastodon",
     name: "Mastodon",
     icon: "mastodon",
     color: "#6364FF",
     cat: "social",
     url: "https://mastodon.social"
   }
   ```

2. Use the official web URL, not an app-store link.
3. `icon` must be a [Simple Icons](https://simpleicons.org/) slug. Run `npm run icons` to fetch it.
4. Pick a category that already exists. If a new category is genuinely needed, add it to `CATEGORIES` and explain why in the pull request.
5. Light-coloured logos need a `tint`, for example `tint: "#111111"`.

## Design guardrails

Pegboard has a direction: a well-kept workshop pegboard. Warm paper, ink, one rust accent, round peg holes and label-maker monospace. Please keep new UI inside that world.

- No gradient fills, glows, glassmorphism or coloured shadows.
- No emoji in interface labels or empty states.
- Sentence case. No exclamation marks.
- Four-pixel spacing scale.
- One accent colour, used rarely.
- One icon style: 1.6px line icons on a 24px grid.
- Motion is one short entrance and small hover feedback. Respect `prefers-reduced-motion`.
- Both themes must work, and the layout must hold at 360px wide.

## Before you open a pull request

- Run the site with `npm start` and check the browser console is clean.
- Test search (`insta`, `fb`, `zzz`), every category chip, the empty state, the theme toggle and the install dialog.
- Check light and dark themes.
- Keep the diff focused. Do not reformat unrelated files.
- Describe what changed and why. Screenshots help for visual changes.

## Commit messages

Use the imperative mood and a short subject line, for example:

```
Add Mastodon to the drawer
Fix focus ring on the pinned rail
```

## License

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).
