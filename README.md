# LUMA K65 — Cinematic Keyboard

An original interactive mechanical-keyboard design study: a single continuous Blender camera journey, scroll-linked playback, a labeled exploded-switch section, and a real-time Three.js product inspector. LUMA is a fictional product concept, not a manufactured keyboard or tested hardware.

![LUMA overview](docs/images/overview.jpg)

## Experience

- **Overview:** the assembled 67-key concept, with frosted surfaces, a dark aluminium case and blue internal lighting.
- **Construction:** the plate, PCB, switches and case separate in a continuous cinematic view.
- **Mechanism:** a macro pass through the keyboard interior. Keys settle before the centered blue aisle; the camera holds and continues toward the complete keyboard.
- **Switch anatomy:** a diagonal five-part breakdown with labels connected to real model parts.
- **Inspect in 3D:** orbit and zoom the matching GLB, move the assembly slider to separate the construction layers, and reset the view.
- **Responsive:** the site adjusts its text composition for small screens, and supports reduced-motion scrolling.

## Screenshots

| Assembly | Blue-lit aisle |
| --- | --- |
| ![Assembly](docs/images/construction.jpg) | ![Blue aisle](docs/images/blue-light.jpg) |
| **Mechanism** | **Completed keyboard** |
| ![Macro mechanism](docs/images/mechanism.jpg) | ![Assembled board](docs/images/assembled.jpg) |
| **Switch breakdown** | **Interactive inspector** |
| ![Switch parts](docs/images/switch-anatomy.jpg) | ![3D inspector](docs/images/inspector.jpg) |

## Getting started

Clone or download the source and start the included local static server. It uses Node.js built-ins, with Three.js already vendored, so no package installation or API key is required.

```bash
node serve.mjs
```

Open `http://127.0.0.1:8765/`. Scroll down or select a header chapter. Click **Inspect in 3D**, drag to rotate, scroll to zoom, and use the Assembly slider to explode or reassemble the layers. The separate switch breakdown sits below the cinematic journey.

## Architecture

```text
LUMA original Blender product & camera
  ├─ 480 rendered frames → 1080p H.264 → scroll-linked video
  ├─ assembled product GLB → Three.js inspector
  └─ separate switch anatomy → diagram PNG + HTML/SVG callouts

HTML/CSS → shot-specific typographic layout
JavaScript → scroll progress, seek coordination, chapter navigation
```

- `dist/` — complete static site, film, 3D asset, diagram, poster and vendored Three.js.
- `serve.mjs` — local server with HTTP byte-range support for video seeking.
- `blender/` — original keyboard and switch-art Blender projects and the render/export scripts.
- `docs/images/` — authentic website viewport screenshots, including mobile and interactive inspection.

## Implementation notes

The 20-second 1920×1080 cinematic consists of 480 frames rendered in Blender at 24 FPS on a GeForce RTX 5050. The delivery video is 12.7 MB at 1080p, down from the 18.5 MB master encode. Its six-frame GOP and fast-start layout support repeated scroll seeks; the WebGL inspector is lazy-loaded when opened to keep the cinematic experience independent of 3D model initialization. The labels are live HTML and SVG, not baked into the movie. Text placements were checked against the actual camera frames, including the centered aisle hold. The inspector's portable glTF materials approximate the Blender optical materials; it is not a separate re-rendering of the cinema.

## Validation

- Entire 480-frame video decoded successfully; no detected all-black intervals.
- Nine scroll positions checked against expected video times in a browser; no JavaScript errors in the recorded test.
- Interactive model opened, exploded, and reset in actual WebGL.
- Ten local browser seek samples: median 15.4 ms before optimization, 12.9 ms after; these are local measurements, not a guarantee for all devices or networks.
- Mobile layout checked at 390px; no horizontal overflow in the tested viewport.

## Credits

Original LUMA product concept, Blender model, rendered imagery, animation and site design. Three.js is distributed under its included MIT license (`dist/vendor/three/LICENSE`). No third-party product artwork or music was included.
