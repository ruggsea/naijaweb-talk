# NaijaWeb talk

20 slides, about 25 minutes, for the AfriLang AI 2026 paper on a Hausa / Igbo / Yorùbá web corpus.

    ./build.sh          # -> out/naijaweb-deck.pdf   (needs Google Chrome, node_modules)
    node audit.js       # geometry check: overflow, clipped text, type under 13 px, columns

Open `index.html` in a browser to present (arrow keys; `s` for speaker notes; `?print-pdf` for the
export layout). The deck is offline: reveal.js and the fonts are vendored.

| file | what it is |
|---|---|
| `index.html` | the deck; one `<section>` per slide, notes in `<aside class="notes">` |
| `STORYBOARD.md` | the argument, the six movements, the job of each slide, where the room can argue |
| `SOURCES.md` | every number with the file it came from, and the claims the deck does not make |
| `IMAGES.md` | provenance of every figure, the fonts and their licences |
| `deck-as-projected.md` | the deck text without the notes, what the cold readers were given |
| `qa/` | rendered pages, gitignored |

## What it argues

For Hausa, Igbo and Yorùbá the web-text problem is what the pages are, not how many there are.

## Things to check before presenting

- The date on the title slide is written as 10 December 2026, assumed from "tomorrow" on 9 December.
- The talk is built for a mixed NLP audience and 25 minutes. For a 15-minute slot, drop slides 3,
  7, 11 and 19.
- All numbers come from the paper's camera-ready build (v1 of the corpus). v1.2 exists but the
  paper reports v1.
