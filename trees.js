// The trees of this site: the ONE list, read by index.html (the cards) and
// tree.html (the picker and the loader). A tree whose file is not in data/
// is listed as "being inferred" and cannot be opened. import-trees.py copies
// the files in and counts their tips (data/tips.js).
//
//   key     the name in the address: tree.html?tree=<key>; also the key of
//           its tip count in data/tips.js
//   file    the phyloXML file, in data/
//   label   the card's and the picker's title
//   desc    what the tree is, in a sentence or two
//   method  how it was inferred: shown on the viewer page, and on the
//           landing page's card unless it is its group's (shown once, under
//           the group's heading); a tree without one takes its group's
//   group   trees naming the same group share a heading (index.html) and a
//           section of the picker (tree.html)
//   config  optional launch settings for the viewer, merged over the defaults
//   view    optional: the view this tree opens in when the address names none,
//           in place of the site's default view
(function () {
    var GENOME = 'Whole genome';
    var STRUCTURAL = 'Structural proteins';
    var REPLICASE = 'Replicase: the mature peptides of ORF1ab';
    var ACCESSORY = 'Accessory proteins (MERS-CoV naming)';

    var PROTEIN_METHOD = 'Amino-acid alignment (MAFFT, automatic strategy); FastTree, JTT model,'
        + ' SH-like local supports; rooted by the records\u2019 taxonomy.';
    var GROUP_METHOD = {};
    GROUP_METHOD[STRUCTURAL] = PROTEIN_METHOD;
    GROUP_METHOD[REPLICASE] = PROTEIN_METHOD;
    GROUP_METHOD[ACCESSORY] = PROTEIN_METHOD;

    // `note`: what a reader of the TREE must know (partial sequences in it);
    // shown after the description on a card and under the method on the
    // tree's own page
    // The site's default view (DEFAULT_VIEW below), with Support Dots on
    var SUPPORT_VIEW = 'show=external,properties,autoHide,visualizations,visualStyles,supportDots'
        + '&labelFields=repseq%3Anuc_acc,repseq%3Astrain,repseq%3Acountry,repseq%3Ayear';

    var peptide = function (key, file, label, desc, note) {
        return {key: key, file: 'data/ORF1ab_' + file + '_tree.xml', label: label, desc: desc, note: note,
            group: REPLICASE};
    };

    var trees = [
        {
            key: 'genome',
            file: 'data/merbecovirus_genome_tree.xml',
            label: 'Whole genomes',
            desc: 'Every distinct near-complete genome of the subgenus, one tip each: MERS-CoV from people and'
                + ' camels beside its relatives in bats and hedgehogs.',
            method: 'Nucleotide alignment (MAFFT, automatic strategy); FastTree, GTR model, SH-like local supports;'
                + ' rooted by the records\u2019 taxonomy.',
            group: GENOME
        },
        {
            key: 'backbone',
            file: 'data/merbecovirus_backbone100b_tree.xml',
            label: 'Whole genomes, clustered',
            desc: 'The same genomes reduced to 103 representatives, one for each cluster of genomes at least 99.3%'
                + ' identical: the backbone of the subgenus, with a bootstrap support on every branch.',
            method: 'Clustering (MMseqs2, 99.3% identity over at least 99% of both genomes); nucleotide alignment'
                + ' (MAFFT, automatic strategy); IQ-TREE, GTR+F+I+R5 model, 100 bootstrap replicates; rooted by'
                + ' the records\u2019 taxonomy.',
            group: GENOME,
            // the bootstrap supports are this tree's point: a dot on every branch at 95% or more
            // (the site's view, with Support Dots added; a view states every switch)
            view: SUPPORT_VIEW
        },
        {
            key: 'spike', file: 'data/Spike_tree.xml', label: 'Spike (S)', group: STRUCTURAL,
            desc: 'The surface glycoprotein that binds the host\u2019s receptor. The structure field says how close'
                + ' each spike is to one with a solved 3D structure.'
        },
        {
            key: 'nucleocapsid', file: 'data/Nucleocapsid_tree.xml', label: 'Nucleocapsid (N)', group: STRUCTURAL,
            desc: 'The protein that packs the RNA genome.',
            note: 'Five tips are partial sequences from Iran (2025), about 170 of the protein\u2019s 413 residues'
                + ' each: where they sit rests on that part alone.'
        },
        {
            key: 'membrane', file: 'data/Membrane_tree.xml', label: 'Membrane (M)', group: STRUCTURAL,
            desc: 'The most abundant protein of the viral envelope.'
        },
        {
            key: 'envelope', file: 'data/Envelope_tree.xml', label: 'Envelope (E)', group: STRUCTURAL,
            desc: 'A small membrane protein, an ion channel, needed for assembly.'
        },
        peptide('nsp1', 'NSP1', 'nsp1', 'Shuts down the host\u2019s protein synthesis.'),
        peptide('nsp2', 'NSP2', 'nsp2', 'A peptide of the replicase whose function is not well understood.'),
        peptide('pl-pro', 'PL-pro', 'nsp3 \u00b7 papain-like protease (PLpro)',
            'The largest peptide: a multi-domain protein whose protease cuts the first peptides out of the polyprotein.'),
        peptide('nsp4', 'NSP4', 'nsp4', 'A membrane protein that, with nsp3 and nsp6, builds the vesicles the virus replicates in.'),
        peptide('3cl-pro', '3CL-pro', 'nsp5 \u00b7 3C-like main protease (3CLpro)',
            'The main protease: it makes most of the cuts that free the replicase peptides.'),
        peptide('nsp6', 'NSP6', 'nsp6', 'A membrane protein of the replication vesicles.'),
        peptide('nsp7', 'NSP7', 'nsp7', 'A small cofactor of the polymerase, with nsp8.'),
        peptide('nsp8', 'NSP8', 'nsp8', 'A cofactor of the polymerase, with nsp7.'),
        peptide('nsp9', 'NSP9', 'nsp9', 'A small RNA-binding protein of the replication complex.'),
        peptide('nsp10', 'NSP10', 'nsp10', 'The cofactor that switches on nsp14 and nsp16.'),
        peptide('rdrp', 'RdRP', 'nsp12 \u00b7 RNA-dependent RNA polymerase (RdRp)',
            'The polymerase that copies the genome: the most conserved protein of the virus.',
            'Two tips are partial sequences from camels in Kazakhstan (2025), 157 and 90 residues long: where they'
                + ' sit rests on that part alone.'),
        peptide('helicase', 'Helicase', 'nsp13 \u00b7 helicase',
            'Unwinds RNA ahead of the polymerase. Where its tree and the RdRp tree disagree, recombination is one'
                + ' explanation, uncertain branches another.'),
        peptide('nsp14', 'NSP14', 'nsp14 \u00b7 exonuclease and cap methyltransferase',
            'Proofreads the copies the polymerase makes, and methylates the cap of the viral RNA.'),
        peptide('nsp15', 'NSP15', 'nsp15 \u00b7 endoribonuclease', 'Cuts viral RNA, which helps the virus hide from innate immunity.'),
        peptide('nsp16', 'NSP16', 'nsp16 \u00b7 2\u2032-O-methyltransferase', 'Completes the cap of the viral RNA, with nsp10.'),
        {
            key: 'ns3', file: 'data/NS3_tree.xml', label: 'NS3', group: ACCESSORY,
            desc: 'The accessory protein of ORF3.'
        },
        {
            key: 'ns4a', file: 'data/NS4A_tree.xml', label: 'NS4A', group: ACCESSORY,
            desc: 'The accessory protein of ORF4a; it binds double-stranded RNA.'
        },
        {
            key: 'ns4b', file: 'data/NS4B_tree.xml', label: 'NS4B', group: ACCESSORY,
            desc: 'The accessory protein of ORF4b.'
        },
        {
            key: 'ns5', file: 'data/NS5_tree.xml', label: 'NS5', group: ACCESSORY,
            desc: 'The accessory protein of ORF5.'
        },
        {
            key: 'orf8b', file: 'data/ORF8b_tree.xml', label: 'ORF8b', group: ACCESSORY,
            desc: 'A protein encoded inside the nucleocapsid gene, in another reading frame. Its sequences fall into'
                + ' three length classes not yet explained: read this tree with care.'
        }
    ];
    trees.forEach(function (t) {
        if (!t.method && GROUP_METHOD[t.group]) {
            t.method = GROUP_METHOD[t.group];
        }
    });

    // The view a tree opens in when the address names none: the tips
    // labelled by their genome's accession, strain, country and year (the
    // same genome reads the same in every tree) instead of their long names.
    // The show= list states every label switch: the ones left out are off,
    // Node Name and Short Names among them.
    var DEFAULT_VIEW = 'show=external,properties,autoHide,visualizations,visualStyles'
        + '&labelFields=repseq%3Anuc_acc,repseq%3Astrain,repseq%3Acountry,repseq%3Ayear';

    window.MERBECOVIRUS = {
        // the download the trees were built from
        source: 'NCBI Virus',
        sourceUrl: 'https://www.ncbi.nlm.nih.gov/labs/virus/',
        downloaded: '2026-12-21',
        // what inferred them
        pipeline: 'repseq',
        pipelineUrl: 'https://github.com/cmzmasek/repseq',
        defaultView: DEFAULT_VIEW,
        // "updated 23 Dec 2026" from the day data/tips.js records for a tree
        // (import-trees.py), or nothing where it records none
        updatedText: function (day) {
            var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day || '');
            var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            return m ? 'updated ' + Number(m[3]) + ' ' + months[Number(m[2]) - 1] + ' ' + m[1] : '';
        },
        // the method shared by a group's trees, shown once under its heading
        groupMethod: GROUP_METHOD,
        trees: trees
    };
}());
