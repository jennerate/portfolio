# jennygechen.com

A plain HTML, CSS and JavaScript site with no build step. GitHub Pages serves it at jennygechen.com (see `CNAME`).

## Files

| File | What it is |
|---|---|
| `content.js` | **Edit this one.** Project titles, descriptions, images and videos, email, LinkedIn, password, and the Scrapbook images. |
| `index.html` | Page structure: nav, intro (Projects), Information, password screen, and the Play desktop. Intro and Experience text live here. |
| `styles.css` | All styling. Sizes are written for a 16" MacBook (1728px wide) and scale with the window; phones use the `.mob` rules. |
| `app.js` | Behaviour: scaling, clock, pixel reveal, redaction and password, copy email, phone layout, and Play. |
| `assets/work/` | Project images and videos. |
| `assets/play/` | Scrapbook images for Play. |
| `assets/fonts/` | Söhne Buch and NeueBit. |
| `google/` | Separate page at /google (unchanged). |

## Swapping a project image or video

1. Export it at 16:9 (ideally 1920×1080). Keep videos as MP4 (H.264) and under about 5 MB.
2. Drop it into `assets/work/`.
3. In `content.js`, point that item's `src` at the new file and set `type` to `'video'` or `'image'`.

## Redacted work

Anything marked `redacted: true` in `content.js` is blurred until someone enters the password. The check runs in the browser and this repo is public, so the real file can be downloaded by anyone. Only commit a pre-blurred version of anything confidential.

## Previewing locally

Run `python3 -m http.server` in this folder and open http://localhost:8000.
