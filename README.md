# Palo Alto in Autumn

An original walkable autumn model of central Palo Alto, written for Apple silicon. The working tree lives in `work/`. Generated applications, archives and previews are in `outputs/` and excluded from version control.

## Prototype

The portable prototype and native renderer share the local map, geometry generators, materials and walking model. The compiled map is included for reproducible builds. It contains local metres with the origin at University and Emerson, positive X toward the bay along University and positive Z along Emerson toward Paly.

From `work/`, use Python 3, Node 22 or newer and esbuild. Run `python3 build.py` for a development HTML file or `python3 build.py --release` for an offline build. Use `node test/ground.mjs` and `node test/path.mjs` to exercise the bridges and route. Browser development tests use Playwright with the Chrome channel.

## City, artwork and code

The playable database in `work/geo/world.json` is shared under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Streets, paths and features include © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Building outlines, street alignments and street trees use the [City of Palo Alto's open geodata](https://opengis.cityofpaloalto.org/OpenGisData/). Heights and private canopy estimates use USGS 3DEP CA Santa Clara County 2020 lidar. The walk combines different survey years and original interpretations of the town.

The procedural art is in `work/src/` and `work/assets/paint.py`. The shop interior atlas uses built-in ImageGen with the prompt in `work/assets/interior-art.txt`. The ambient breeze and birds loop uses Sound. Third-party code and typefaces have license files in `work/vendor/`.
