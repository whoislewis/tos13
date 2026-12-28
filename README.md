# TOS13 · Textile Opportunity Space 13

Landing page for TOS13, a digital fieldlab for the Dutch textile ecosystem.

Static site for GitHub Pages, no build step:

- `index.html`: the page
- `assets/site.css`: shared styles and hover states
- `assets/site.js`: logo drop, smooth scrolling and the sign-up card
- `img/`: team photos and favicon

## Sign-up form

The newsletter and join forms are not connected yet. Until a form service is set up, submitting shows a notice that no recipient has been configured. To connect one, set `FORM_ENDPOINT` at the top of `assets/site.js` to the service's endpoint URL (for example a Formspree form URL).

TOS13 is co-funded by CLICKNL through the PPS-toeslag for public-private research (grant number TKI2206-CI26007).
