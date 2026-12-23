# q3son.github.io

My portfolio, in [English](https://q3son.github.io/) and [Spanish](https://q3son.github.io/es/).

The cover is a working digital twin of a factory cell. `plant/hero.js` renders the same controller and plant simulation used in [Concurso_PLC](https://github.com/Q3son/Concurso_PLC), and the red button is a real emergency stop for it. Visitors who prefer reduced motion get a still image.

- `build.py` holds the text in both languages and writes `index.html` and `es/index.html`. Run `python3 build.py` after editing it.
- `demos/` has the full control panel and the TicketStorm visualizer.

To view it locally: `python3 -m http.server 8000`. Typeface: Archivo (SIL OFL).
