# Motion Ink

A responsive, static website starter for a tattoo studio. It uses plain HTML,
CSS, and JavaScript and can be hosted on GitHub Pages or any static host.

## Visual system

- Display type uses self-hosted **Rock Salt** for streaky dry-ink headlines and
  navigation, with **Sedgwick Ave Display** for stamps, ticker, and street-tag
  accents. Body copy and form fields use **Barlow** for readability.
- The page background is a layered urban wall: brick/plaster photography,
  cracked concrete texture, paint splatters, drips, and overspray.
- Local graphic assets live in `assets/`, including the white transparent logo,
  wall textures, splatters, hero art, and section drips.

Fonts are licensed under the SIL Open Font License.

## Before launch

- Add the artist bio, portfolio images, pricing guidance, and policies.
- The transparent white logo is used in the header, footer, and browser icon.
- Replace social and livestream placeholders with the studio's real channels.
- Get explicit, documented client consent before recording or livestreaming; keep
  private consultations and identifying details off camera.

## Run locally

Open `index.html` in a browser, or start a local static server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The booking form opens a prefilled email in the visitor's mail app. It does not
store or transmit personal information from this site.
