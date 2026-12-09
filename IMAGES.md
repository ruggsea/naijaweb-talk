# IMAGES

Every object on the slides is ours, or the paper's own figure. Nothing was taken from a third party,
so there is no licence question beyond the fonts.

| file | what it is | made from | used on |
|---|---|---|---|
| `assets/fig/paper-p1.png` | page one of our paper, top 62 % | `paper/main_camera.pdf` page 1, `pdftoppm -r 200`, cropped | 7 |
| `assets/fig/pipeline.png` | Figure 1 of our paper, the funnel | `paper/main_camera.pdf` page 2, cropped | 9 |
| `assets/fig/six-corpora.png` | Figure 4 of our paper | `paper/figures/C1_…curves10.png` | 16 |
| `assets/fig/cls-vs-random.png` | Figure 3 of our paper | `paper/figures/M5_larry_vs_M3_random_curves10.png` | 14 |
| `assets/fig/dedup-bars.png` | bottom panel of Figure 2 | `paper/figures/dedup_ablation.png`, cropped to the per-set bars | 15 |
| `assets/fig/annotator.png` | the annotation tool on a real Hausa page | `paper/figures/annotation_ui.png`, cropped to the document pane | 10 |

The site lists on slide 4 and the tables are typeset in the deck from
`results/official/corpus_profile.md` and `paper/gen/*.tex`, not screenshotted.

## Fonts (all OFL, vendored in `vendor/fonts/`)

- **Gentium Book Plus** Regular, Italic, Bold — SIL, OFL. Downloaded from Google Fonts, subset to
  Latin, Latin-1 Supplement, Latin Extended-A/B, Latin Extended Additional (U+1E00–1EFF, which is
  where ṣ and ẹ live) and punctuation. Chosen because the three language names need ẹ ọ ṣ and the
  common display faces do not carry them.
- **JetBrains Mono** 400, 500 — OFL, Google Fonts subsets (latin, latin-ext, vietnamese), used for
  the running head, folios, citations, URLs and labels.
- **Inter** 400, 500, 600 — OFL, fetched with the same subsets and currently unused; keep or drop.

A subset trap worth remembering: Google's `vietnamese` subset carries U+1EA0–U+1EF9 (ẹ, ọ), but
`ṣ` (U+1E63) is in neither `latin-ext` nor `vietnamese` for these families, so EB Garamond,
Space Grotesk and JetBrains Mono all render "Yorùbá" with a fallback glyph for the ṣ. Gentium Book
Plus has the whole block.
