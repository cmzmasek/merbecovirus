#!/usr/bin/env python3
"""Copies the trees of a repseq run into data/ and counts their tips.

    python3 -I import-trees.py <genome run dir> <proteins run dir> <backbone run dir>

Every file named in FILES is copied as it is (the trees are repseq's own
output, never edited here), and data/tips.js is written with the number of
tips of each: the landing page shows it without downloading the trees.

tips.js also holds the day each tree was last updated here: today for a
file whose bytes this run changed (or that is new), the day already
recorded for one it left as it was.
"""
import datetime
import os
import re
import shutil
import sys

# key -> (which run, path inside that run's directory)
FILES = {
    'genome': ('genome', 'merbecovirus_genome_tree.xml'),
    'backbone': ('backbone', 'merbecovirus_backbone100b_tree.xml'),
}
for p in ['Spike', 'Nucleocapsid', 'Membrane', 'Envelope', 'NS3', 'NS4A', 'NS4B', 'NS5', 'ORF8b']:
    FILES[p.lower()] = ('proteins', 'merbecovirus_proteins_extra_protein/' + p + '_tree.xml')
for p in ['NSP1', 'NSP2', 'PL-pro', 'NSP4', '3CL-pro', 'NSP6', 'NSP7', 'NSP8', 'NSP9', 'NSP10',
          'RdRP', 'Helicase', 'NSP14', 'NSP15', 'NSP16']:
    FILES[p.lower()] = ('proteins', 'merbecovirus_proteins_polyprotein/ORF1ab_' + p + '_tree.xml')


def tips(xml):
    """Clades holding no clade of their own."""
    n = 0
    has_child = []
    for m in re.finditer(r'<clade[\s>]|</clade>', xml):
        if m.group(0) == '</clade>':
            if not has_child.pop():
                n += 1
        else:
            if has_child:
                has_child[-1] = True
            has_child.append(False)
    return n


def main():
    runs = {'genome': sys.argv[1], 'proteins': sys.argv[2], 'backbone': sys.argv[3]}
    here = os.path.dirname(os.path.abspath(__file__))
    data = os.path.join(here, 'data')
    os.makedirs(data, exist_ok=True)
    counts = {}
    # the days recorded by the last import, read back from tips.js
    updated = {}
    tips_js = os.path.join(data, 'tips.js')
    if os.path.exists(tips_js):
        with open(tips_js, encoding='utf-8') as f:
            block = re.search(r'MERBECOVIRUS_UPDATED = \{(.*?)\}', f.read(), re.S)
        if block:
            updated = dict(re.findall(r"'([^']+)': '(\d{4}-\d{2}-\d{2})'", block.group(1)))
    today = datetime.date.today().isoformat()
    for key, (run, rel) in FILES.items():
        src = os.path.join(runs[run], rel)
        dst = os.path.join(data, os.path.basename(rel))
        with open(src, 'rb') as f:
            new = f.read()
        old = None
        if os.path.exists(dst):
            with open(dst, 'rb') as f:
                old = f.read()
        if old != new or key not in updated:
            updated[key] = today
        shutil.copyfile(src, dst)
        with open(dst, encoding='utf-8') as f:
            counts[key] = tips(f.read())
        print('%-14s %5d tips  %s' % (key, counts[key], os.path.basename(rel)))
    with open(os.path.join(data, 'tips.js'), 'w', encoding='utf-8') as f:
        f.write('// written by import-trees.py: the tips of each tree, counted in its file\n')
        f.write('window.MERBECOVIRUS_TIPS = {\n')
        f.write(',\n'.join("    '%s': %d" % (k, v) for k, v in counts.items()))
        f.write('\n};\n')
        f.write('// the day each tree was last updated here (a file this import changed: the day of the import)\n')
        f.write('window.MERBECOVIRUS_UPDATED = {\n')
        f.write(',\n'.join("    '%s': '%s'" % (k, updated[k]) for k in counts))
        f.write('\n};\n')


if __name__ == '__main__':
    main()
