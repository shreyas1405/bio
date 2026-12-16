# Shreyas Satish

My bio as a street in Bengaluru. Scroll to walk from morning to night. Each building is a job, a project or my college, and you can point at people and objects for more.

![The street](site/assets/images/preview.jpg)

## Run it

The 3D part needs a web server, so opening `site/index.html` by double-clicking shows only the text. From this folder:

    python -m http.server 8000 --directory site

Then open http://localhost:8000.

## Where things are

| Path | What it holds |
|---|---|
| `site/index.html` | All the words |
| `site/assets/css/style.css` | Page styling |
| `site/assets/js/ui.js` | Menu, panels, scroll position, time of day |
| `site/assets/js/street.js` | Camera, light, sky and the frame loop |
| `site/assets/js/stops/` | One file per stop on the street |
| `site/assets/js/city.js` | Road, skyline and the metro train |
| `site/assets/js/traffic.js` | Cars, auto, bus, cyclist, walkers |
| `site/assets/js/people.js` | How people are built and move |
| `site/assets/js/kit.js`, `pieces.js` | Materials, shapes, trees, windows, lamps |
| `site/assets/images/` | Icon and share picture |
| `site/assets/vendor/three/` | [three.js](https://threejs.org) r180, MIT licence |

Every model and texture is drawn in code. There are no downloaded 3D assets.
