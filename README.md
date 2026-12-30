# Motion Ink

A responsive, static website starter for a tattoo studio. It uses plain HTML,
CSS, and JavaScript and can be hosted on GitHub Pages or any static host.

## Visual system

- Display type uses self-hosted **Dead Secretary** for tall, distressed
  headlines, navigation, and display accents. Body copy and form fields use
  **Barlow** for readability.
- The page background is a layered urban wall: brick/plaster photography,
  cracked concrete texture, and a few large intentional paint splatters.
- Local graphic assets live in `assets/`, including the white transparent logo,
  wall textures, splatters, hero art, and section drips.

Barlow, Road Rage, Sedgwick Ave Display, and Rubik Spray Paint are licensed
under the SIL Open Font License. Acidic is © 1995, 96 Surface Design Group/SDG.
Dead Secretary is © Andrew Hart / Dirt2.com and the free file is personal-use
only; commercial use and web embedding need a SickCapital license. Confirm
rights before launch.

## Before launch

- Add the artist bio, pricing guidance, and policies. The portfolio page displays
  129 works extracted from the supplied Motion Ink portfolio.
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
