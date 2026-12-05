# Ehab & SH - wedding invitation site

A static invitation page: one HTML file, one stylesheet, one script, three photos, two fonts and a music loop. No framework, no build step, no dependencies.

Live site: https://ahmedohmed.github.io/invitation/ (GitHub Pages, branch `main`, folder `/`)

## Files

| file | what it is |
| --- | --- |
| `index.html` | markup: envelope screen, card, venue block, sound control |
| `style.css` | all styling: palette, envelope, card, petals, buttons |
| `script.js` | envelope opening, petals and hearts, venue map button, music |
| `rings.jpg`, `bouquet.jpg`, `couple.jpg` | photos (Pexels licence, no faces) |
| `butterfly.png` | butterfly motif, blended into the card with `mix-blend-mode` |
| `grain.png` | paper grain texture behind the card |
| `Cormorant.ttf`, `GreatVibes.ttf` | self-hosted fonts, no external requests |
| `music.mp3` | 21s loop, normalised to about -0.2 dBFS peak |

## Build

There is no build. Open `index.html`, or serve the folder so audio and fonts load over http:

    python3 -m http.server 8000

## Deploy

Pages serves the root of `main`, so publishing means committing the changed files to `main`:

    GH_TOKEN=... ./deploy.sh index.html style.css

`deploy.sh` pushes files through the GitHub contents API and waits until Pages reports `built`. It needs a token with `public_repo` scope. With plain git it is just:

    git add -A && git commit -m "update" && git push origin main

This `source` branch holds the same files plus this README and the deploy script. Pages does not serve it.

`video/` holds the source of the earlier 30s vertical video build, with its own README.

## How it works

- The envelope fills the screen. Tapping it, or the TAP TO OPEN pill, opens the invitation; it also opens itself after two seconds.
- Petals and hearts are generated in JS. The sharp foreground layer is confined to the side margins so it never crosses the card text; the blurred layer sits behind it as depth. `prefers-reduced-motion` switches them off.
- Music is a plain audio element with loop and playsinline. Browsers block sound before a gesture, so it tries to autoplay, then starts on the first tap anywhere, unlocking an AudioContext with a silent buffer first (the iOS pattern) and retrying if play() is rejected.
- The venue block is a single link to an Apple Maps pin, with an OPEN IN MAPS pill under the address.

## Editing content

- Names, date, time, venue and the closing line are plain text in `index.html`.
- The map destination is `MAP_URL` at the top of the venue block in `script.js`.
- Palette: `#3b0f16` burgundy, `#efe7da` cream, `#c6a25b` champagne, `#cf93a2` pink.
- Copy is in English and the uppercase small caps are done in CSS, so the HTML stays in normal case.
