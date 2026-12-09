# NaijaWeb talk — storyboard (10 minutes)

The slot is 10 minutes, no discussion slides. Ten slides, roughly a minute each. The 25-minute
version is `full-talk.html` (20 slides); this is the one that fits the slot.

## The claim

For Hausa, Igbo and Yorùbá the corpus problem is which pages count as the language, not how many
there are.

## The arc, four movements

1. **Size is not the difference.** Five corpora already cover these languages, all within 5 % of
   ours, so at equal tokens any gap in loss comes from the text. Ends on: what is in it?
2. **What is in them.** FineWeb-2's and HPLT's Igbo and Yorùbá are translated copies of foreign
   gadget blogs; two URL rules take 29.5 % of the pages. Ends on: what is left after the rules?
3. **The corpus and the humans.** 856,317 documents; a four-key codebook with no key for machine
   translation, and a classifier that agrees with the raters on 81 % of 180 documents.
4. **The test.** Equal tokens: 0.008 ahead of WURA, 0.14 to 0.16 ahead of the rest; the classifier
   buys 0.005, deduplication buys 0.106.

## Slide list, with the time budget

| # | job | time |
|---|---|---|
| 1 | title, the claim as a sentence | 30 s |
| 2 | the five corpora and their sizes: size is not the difference | 1 min |
| 3 | what their pages are: the translated gadget blogs | 1.5 min |
| 4 | the two URL rules and 29.5 % | 1 min |
| 5 | the sankey: first stage on screen, three clicks to 856,317 documents | 1 min |
| 6 | the codebook, no MT key, the classifier at 81 % | 1.5 min |
| 7 | equal tokens: lowest mean, and the losses named | 1.5 min |
| 8 | three numbers: 29.5 %, 0.106, 0.005 | 1 min |
| 9 | limits, four lines | 45 s |
| 10 | close: the editorial decision | 30 s |

## What was cut from the 25-minute version and why

- The paper page and the release-composition slide: no time, and the funnel carries both.
- The mechanism diagram, the agreement table, the test-configuration slide, the classifier-vs-random
  curve and the per-set wins table: each is a slide's worth of time for a point that a caption or a
  speaker note now carries.
- The deduplication figure: its number survives on slide 8, where it is set against the classifier.

## Where the room can argue

- After 3: is a fluent translation wrong text for pretraining?
- After 7: is 0.008 over WURA worth a paper?
