# Shreyas Satish

My bio as a street in Bengaluru. Scroll to walk from morning to night. Each building is a job, a project or my college, and you can point at people and objects for more.

![The street](assets/images/preview.jpg)

## Run it

The 3D part needs a web server, so opening `index.html` by double-clicking shows only the text. From this folder:

    python -m http.server 8000

Then open http://localhost:8000.

## Where things are

| Path | What it holds |
|---|---|
| `index.html` | All the words |
| `assets/css/style.css` | Page styling |
| `assets/js/ui.js` | Menu, panels, scroll position, time of day |
| `assets/js/street.js` | Camera, light, sky and the frame loop |
| `assets/js/stops/` | One file per stop on the street |
| `assets/js/city.js` | Road, skyline and the metro train |
| `assets/js/traffic.js` | Cars, auto, bus, cyclist, walkers |
| `assets/js/people.js` | How people are built and move |
| `assets/js/kit.js`, `pieces.js` | Materials, shapes, trees, windows, lamps |
| `assets/images/` | Icon and share picture |
| `assets/vendor/three/` | [three.js](https://threejs.org) r180, MIT licence |

Every model and texture is drawn in code. There are no downloaded 3D assets.
