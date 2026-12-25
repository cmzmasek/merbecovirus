# Merbecovirus

A small static site: phylogenetic trees of the betacoronavirus subgenus
*Merbecovirus*, drawn in the browser with
[Archaeopteryx.js](https://cmzmasek.github.io/archaeopteryx-js/). The trees are
inferred with [repseq](https://github.com/cmzmasek/repseq).

- `index.html`: the landing page, a card per tree.
- `tree.html?tree=<key>`: the viewer page, with a picker for the other trees.
- `trees.js`: the one list of trees (key, file, label, description, note, method,
  group), the groups' shared method, and the view a tree opens in. A tree whose
  file is not in `data/` is shown as "being inferred".
- `data/`: the phyloXML files, exactly as repseq wrote them, and `tips.js`
  (their tip counts, so the landing page need not download them, and the day
  each tree was last updated: the day of the import that changed its file).
- `import-trees.py`: copies a run's trees into `data/` and writes `tips.js`:

      python3 -I import-trees.py <genome run dir> <proteins run dir> <backbone run dir>
- `lib/`: a copy of the viewer's libraries; `./sync-lib.sh` refreshes it from
  the Archaeopteryx.js checkout beside this folder.

To add a tree: add it to `FILES` in `import-trees.py` and to `trees.js`, then run the import.

To look at the site locally (a browser cannot fetch from `file://`):

    python3 -m http.server 8766

then open <http://localhost:8766/>.
