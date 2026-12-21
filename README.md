# Merbecovirus

A small static site: phylogenetic trees of the betacoronavirus subgenus
*Merbecovirus*, drawn in the browser with
[Archaeopteryx.js](https://cmzmasek.github.io/archaeopteryx-js/). The trees are
inferred with [repseq](https://github.com/cmzmasek/repseq).

- `index.html`: the landing page, a card per tree.
- `tree.html?tree=<key>`: the viewer page, with a picker for the other trees.
- `trees.js`: the one list of trees (key, file, label, description, method).
  A tree whose file is not in `data/` yet is shown as "being inferred".
- `data/`: the phyloXML files.
- `lib/`: a copy of the viewer's libraries; `./sync-lib.sh` refreshes it from
  the Archaeopteryx.js checkout beside this folder.

To add a tree: put its file in `data/` and add an entry to `trees.js`.

To look at the site locally (a browser cannot fetch from `file://`):

    python3 -m http.server 8766

then open <http://localhost:8766/>.
