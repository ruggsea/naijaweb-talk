# IMAGES and brand assets

Every object on the slides is ours or the paper's own figure. Nothing came from a third party, so
there is no licence question beyond the fonts.

| file | what it is | made from | used on |
|---|---|---|---|
| `assets/fig/pipeline.png` | Figure 1 of our paper, the funnel | `paper/main_camera.pdf` page 2, cropped at 200 dpi | 5 |
| `assets/fig/six-corpora.png` | Figure C.1 of our paper | `paper/figures/C1_…curves10.png` | 7 |
| `assets/fig/annotator.png` | the annotation tool on a real Hausa page | `paper/figures/annotation_ui.png`, cropped to the document pane | 6 |
| `assets/brand/cscs-mark.svg` | (CS)² shield mark | `cs2-brand-kit/assets/` | 1, 10 |
| `assets/brand/cscs-logo-full.svg` | (CS)² lock-up | `cs2-brand-kit/assets/` | spare |
| `assets/brand/unigraz-logo.png` | University of Graz mark | `cs2-brand-kit/assets/` | 1, 10 |

`full-talk.html` also uses `assets/fig/paper-p1.png` (page one of the paper), `assets/fig/dedup-bars.png`
(bottom panel of Figure 2) and `assets/fig/cls-vs-random.png` (Figure C.2).

The top-site lists and all tables are typeset in the deck from `results/official/corpus_profile.md`
and `paper/gen/*.tex`, not screenshotted.

## Brand

(CS)² tokens copied from `cs2-brand-kit/colors_and_type.css`: `#0000B2` blue, `#F280FF` magenta,
`#FED400` gold, `#1C1C00` ink, `#FAFAF5` surface. The marks are used unaltered; magenta appears on
blue panels and as the 12 px square in the section label, per the kit.

## Fonts (all OFL, vendored in `vendor/fonts/`)

Space Grotesk 400–700 (display), Inter 400–600 (body), JetBrains Mono 400/500 (numbers, labels,
citations), Playfair Display 500 italic (emphasis on blue). Google Fonts subsets: latin, latin-ext
and vietnamese; the union of the three carries ẹ, ọ and ṣ, so the Yorùbá words render without a
fallback. JetBrains Mono has no ṣ, which is why it is never asked to set one.
