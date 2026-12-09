# NaijaWeb talk — storyboard

Assumption (the brief did not say): a research talk of about 30 minutes plus questions, to a mixed
academic audience that knows NLP but not these three languages and not web-crawling. Written before
the deck, revised after one critique round.

## The claim

For Hausa, Igbo and Yorùbá the web-text problem is what the pages are, not how many there are.

## The arc, six movements

1. **The gap.** Three languages, a quarter of a billion people, and little clean text.
   Ends on: which of the five corpora would you train on?
2. **What is in them.** FineWeb-2 and HPLT for Igbo and Yorùbá are machine-translated gadget blogs
   and Wikipedia stubs. 29.5 % of the pages our language ID finds are translated localisations or
   translated paths. Ends on: what do you do about a page that is fluent and wrong?
3. **What we built.** 30 snapshots read in full, the rules, MinHash across snapshots, the release.
   Ends on: what is left after you remove the duplicates?
4. **What the humans said.** 42 annotators, 5,226 labels, κ 0.22; a classifier that agrees with them
   on 81 % of 180 held-out documents. Ends on: does that selection make a better corpus?
5. **The test at equal tokens.** The classifier buys 0.005 bpb. Across-snapshot dedup buys 0.106.
   Against five corpora we are 0.008 ahead; the win is uneven. Ends on: what is actually doing the work?
6. **Close.** Machine translation and duplicates, not classifier taste, are where the loss is.

## Slide list (job of each slide)

1. Title. The claim as a sentence.
2. Three words, one country: Hausa, Igbo, Yorùbá; 237.5M people; low-resource for technology.
3. The five corpora that already exist, with their own published sizes.
4. FineWeb-2's Igbo pages, our own top-sites measurement.
5. The same pattern in HPLT and in Yorùbá.
6. The mechanism: one foreign site, three language paths, one source text.
7. How much: 1,210,383 of 4,099,520 pages removed by the two URL rules; 227,279 wiki pages.
8. The paper (page one).
9. The funnel: 4.1M → 1.45M → 660,984 → 856,317 documents; 527.4M tokens.
10. Deduplication: 792,777 duplicates, 52 % of what survived the rules.
11. What the release is made of: 67.7 % Common Crawl, 4.1 % re-crawl, 28.2 % FineWeb-2; 4,258 sites.
12. The annotation tool and the four keys; 5,226 labels on 2,892 documents from 42 annotators.
13. Agreement: 61.0 % pairwise, κ 0.22; 80.2 % binary among trained raters; one rater at 2.1 % keep.
14. The classifier: 1,901 training documents from 771 hosts; 81.1 % on 180 gold documents.
15. What it removes: 30.3 % Hausa, 22.6 % Igbo, 42.0 % Yorùbá of tokens.
16. The test: 134.1M-parameter model, 290.4M tokens per corpus, 12 held-out sets, 5 seeds.
17. Classifier against random: +0.0227 after one epoch, +0.0047 after ten.
18. Deduplication, the payoff of slide 10: 1.2871 against 1.3927; every seed.
19. Six corpora: 1.302 ours, 1.310 WURA, 1.440 MADLAD clean, 1.449 FineWeb-2, 1.454 MADLAD noisy, 1.464 HPLT.
20. The win is uneven: 8 wins, 3 losses, 1 cannot tell against WURA; without Wikipedia 1.328 against 1.340.
21. The three numbers side by side: 29.5 % of pages were machine translation, 0.106 bpb from dedup, 0.005 bpb from the classifier.
22. The released corpus and classifier.
23. Limits: 129 unanimous gold documents; 7 Yorùbá negatives; Igbo is 53.3 % one Wikipedia; the MT list is 634 hand-checked hosts.
24. Close: which pages count as the language is an editorial decision, and it moves the loss.

## Discussion points

- After 5: does the room agree that a fluent translation is wrong text for pretraining?
- After 17: does the room trust a 180-document test set at all?
