# NaijaWeb talk

Ten slides for a 10-minute slot: AfriLang AI 2026 paper on a Hausa / Igbo / Yorùbá web corpus.
Live at https://ruggsea.github.io/naijaweb-talk/

    ./build.sh          # -> out/naijaweb-deck.pdf (needs Google Chrome, node_modules)
    node audit.js       # geometry check: overflow, clipped text, type under 13 px

Open `index.html` to present (arrows; `s` for speaker notes). The deck is offline: reveal.js and the
fonts are vendored. `full-talk.html` is the 25-minute version, 20 slides, same argument, not the one
that fits the slot.

| file | what it is |
|---|---|
| `index.html` | the 10-minute deck: one `<section>` per slide, notes in `<aside class="notes">` |
| `full-talk.html` | the 20-slide version, if the slot ever gets longer |
| `deck.pdf` | the 10-minute deck as PDF |
| `STORYBOARD.md` | the argument, the movements, the job and time budget of each slide |
| `SOURCES.md` | every number with the file it came from, and what the deck does not claim |
| `IMAGES.md` | provenance of each figure, the fonts, the lab brand assets |
| `deck-as-projected.md` | the deck text without notes, what the cold readers were given |
| `qa/`, `out/` | renders, gitignored |

## The argument

For Hausa, Igbo and Yorùbá the corpus problem is which pages count as the language, not how many
there are: 29.5 % of the pages that pass a language ID are translated copies of foreign pages, and
removing them and the duplicates is what moves held-out loss.

## Brand

(CS)² design system: deep blue `#0000B2`, magenta `#F280FF`, Space Grotesk display, Inter body,
JetBrains Mono for numbers, Playfair Display italic for emphasis on blue. The marks in
`assets/brand/` are the lab's own and are used unaltered.

## Before presenting

- The date reads 10 December 2026, assumed from "tomorrow" on 9 December.
- Ten minutes: about a minute a slide. The time budget per slide is in `STORYBOARD.md`.
- Slide 5 opens with the first stage and its removal already drawn, then builds on three clicks
  (deduplication, the two added sources, the classifier). Every other slide is a single step, and
  the PDF always shows the complete figure.
- All numbers are from the paper's camera-ready build (corpus v1). v1.2 exists; the paper reports v1.
