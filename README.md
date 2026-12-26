# Password Generator

Memorable passwords from random words, with your choice of separators, digits and capitals. Also works from iOS Shortcuts.

Live at **[raiwet.ca/password-generator](https://raiwet.ca/password-generator/)**, served by GitHub Pages from `docs/`.

## Before relying on it

- **The strength shown is only true for a password it made and nobody changed.** It assumes that an attacker knows exactly how this page works. Swapping in your own words makes it weaker.
- **It doesn't keep or check passwords.** It can't tell if one has leaked, and a password copied to the clipboard stays there until something replaces it. Other apps may be able to read it.
- **Don't reuse one.** A password manager is still the best place for them.
- **The words are a fixed list of 7,772,** in `app.js`. A shorter list would make every password weaker, so don't trim it.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page |
| `docs/assets/css/style.css` | This tool's own styles |
| `docs/assets/js/app.js` | The word list and the page itself |
| `docs/assets/svg/icon.svg`, `docs/assets/png/icon.png` | Its icon (the PNG is for home screens) |

## Tests

The tests check that it opens without errors, can be installed, works offline, opens its Guide, and does its job. They run on GitHub after every push.

To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
npm ci
npx playwright install chromium
npx playwright test
```

## Shared files

It also loads files shared by all the tools from the main site (raiwet.github.io), by
dated release. This one uses **2026-12-23**:

- `/projects/assets/css/2026-12-23/tool.css` and `scroll.css`: the base look and scroll bars
- `/projects/assets/js/2026-12-23/look.js`: the site's look when opened from raiwet.ca
- `/projects/assets/css/2026-12-23/popup.css` and `/projects/assets/js/2026-12-23/popup.js`: the Guide pop-up

To move it to a newer release, change `2026-12-23` in `docs/index.html` and check the
tool still looks and works right. Details are in the main site's
`docs/projects/assets/js/README.md`.

Your data is saved in the browser on raiwet.ca, so it isn't affected by which repo
serves the page.
