# Video build (earlier deliverable)

Before the website there was a 30s vertical video (1080x1920, 30fps, silent), built from `invite.html`: the page is rendered frame by frame in Chrome and the frames are encoded with ffmpeg. The site is the live deliverable; this folder is kept so the video can be rebuilt or re-cut.

## What is here

- `invite.html` - the video composition: envelope opening, four text cards, three photos, in a 1080x1920 stage.
- `render.js` - Puppeteer frame renderer. `node render.js 0 900 f` screenshots frames 0-900 into `frames/`.

## What it needs

- Node with `puppeteer-core` and a Chrome binary (edit the `executablePath` in `render.js`).
- `render.js` loads the page from `file://` - point it at wherever you put `invite.html`.
- Assets referenced by `invite.html`: `assets/photos/p1.jpg`, `p2.jpg`, `p3.jpg`, `assets/burgundy.png`, `assets/paper.png`, `assets/butterfly.png`, and the fonts `fonts/CormorantGaramond[wght].ttf`, `fonts/GreatVibes-Regular.ttf`, `fonts/Parisienne-Regular.ttf`. Those binaries are not stored in this repo to keep it light: the three photos are the same shots as `rings.jpg`, `bouquet.jpg` and `couple.jpg` in the repo root, and the fonts are Cormorant Garamond, Great Vibes and Parisienne.

## Encode

    node render.js 0 900 f
    ffmpeg -framerate 30 -i frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4
