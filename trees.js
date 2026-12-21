// The trees of this site: the ONE list, read by index.html (the cards) and
// tree.html (the picker and the loader). A tree whose file is not in data/
// yet is listed as "being inferred" and cannot be opened.
//
//   key     the name in the address: tree.html?tree=<key>
//   file    the phyloXML file, in data/
//   label   the card's and the picker's title
//   desc    what the tree is, in a sentence or two
//   method  how it was inferred, shown small under the description
//   group   optional: trees naming the same group share a heading (index.html)
//           and a section of the picker (tree.html); without one a tree sits
//           under "Trees"
//   config  optional launch settings for the viewer, merged over the defaults
window.MERBECOVIRUS = {
    // the download the trees were built from
    source: 'NCBI Virus',
    sourceUrl: 'https://www.ncbi.nlm.nih.gov/labs/virus/',
    downloaded: '2026-12-21',
    // what inferred them
    pipeline: 'repseq',
    pipelineUrl: 'https://github.com/cmzmasek/repseq',
    trees: [
        {
            key: 'genome',
            file: 'data/merbecovirus_genome_tree.xml',
            label: 'Whole genomes',
            desc: 'Every distinct near-complete genome of the subgenus: one tip per genome, identical records collapsed, coloured by species.',
            method: 'Nucleotide alignment of genomes of 28,000–31,000 nt with at most 5% ambiguous bases; FastTree, SH-like local supports.'
        },
        {
            key: 'rdrp',
            file: 'data/merbecovirus_rdrp_RdRP_tree.xml',
            label: 'RdRp (nsp12) protein',
            desc: 'The RNA-dependent RNA polymerase, cut out of the ORF1ab replicase polyprotein of the same genomes.',
            method: 'MAFFT L-INS-i; IQ-TREE with ModelFinder, 1,000 ultrafast bootstrap replicates and SH-aLRT.'
        },
        {
            key: 'helicase',
            file: 'data/merbecovirus_rdrp_Helicase_tree.xml',
            label: 'Helicase (nsp13) protein',
            desc: 'The neighbouring mature peptide of the same polyprotein: where it disagrees with the RdRp tree, recombination within ORF1ab is one explanation.',
            method: 'MAFFT L-INS-i; IQ-TREE with ModelFinder, 1,000 ultrafast bootstrap replicates and SH-aLRT.'
        },
        {
            key: 'orf1ab',
            file: 'data/merbecovirus_rdrp_tree.xml',
            label: 'ORF1ab replicase polyprotein',
            desc: 'The whole replicase polyprotein, about 7,100 amino acids: the context the RdRp and helicase trees are cut from.',
            method: 'MAFFT L-INS-i; IQ-TREE with ModelFinder, 1,000 ultrafast bootstrap replicates and SH-aLRT.'
        }
    ]
};
