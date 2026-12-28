# TOS13 · Textile Opportunity Space 13

Landing page for TOS13, a digital-physical fieldlab for the Dutch textile sector at the Textile Campus in Tilburg.

A static site without a build step, ready for GitHub Pages or any other static host.

```
index.html            the page
assets/site.css       all styles (design tokens at the top, responsive rules at the bottom)
assets/site.js        logo animation and the sign-up dialog
assets/fonts/         Geist and Geist Mono, self-hosted (SIL Open Font License, see OFL.txt)
img/                  team photos, CLICKNL logo and favicon
```

## Editing

- Colours, spacing and corner radii are CSS custom properties in `:root` at the top of `assets/site.css`.
- Breakpoints: tablet at 1080px, phone at 640px.
- Events, team members and partners are plain lists in `index.html`.

## Sign-up form

The newsletter and join forms are not connected yet. Submitting shows a notice that no recipient has been set up.

To connect a form service, set `FORM_ENDPOINT` at the top of `assets/site.js` to the service's endpoint (for example a Formspree form URL). The forms then post their fields as `FormData` and show a thank-you message on success.

## Funding

TOS13 is co-funded by CLICKNL through the PPS-toeslag for public-private research (grant number TKI2206-CI26007).
