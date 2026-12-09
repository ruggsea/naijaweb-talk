--- slide 1 ---
NaijaWeb Hausa · Igbo · Yorùbá
Web corpus · pretraining · University of Graz
What a web corpus for Hausa, Igbo and Yorùbá is actually made of.
Ruggero Lazzaroni, Olaniyi Moluga, Jana Lasser · 10 December 2026

--- slide 2 ---
1 The gap
Three languages, a quarter of a billion people, little clean text to train on.
Hausa Igbo Yorùbá
Nigeria has 237.5 million people. These are its three largest languages after English, and all three are low-resource for language technology.
What exists for them is web text, and web text is not a neutral sample of a language.
cite: World Bank SP.POP.TOTL (2025); Eberhard, Simons & Fennig (2024); Joshi et al. (2020).

--- slide 3 ---
1 The gap
Five corpora already cover these languages; the largest is 5 % bigger than ours.
Corpus Million tokens, one tokenizer Hausa Igbo Yorùbá
MADLAD-400, noisy 739.3 44.1% 37.9% 17.9%
FineWeb-2 491.9 64.9% 19.3% 15.8%
NaijaWeb, ours 705.2 75.0% 15.0% 10.0%
HPLT 2.0, cleaned 292.6 59.5% 18.8% 21.7%
MADLAD-400, clean 292.4 50.6% 24.7% 24.7%
WURA 290.4 66.6% 16.5% 16.9%
Every corpus put through our tokenizer and our MinHash deduplication, so the column compares like with like. MADLAD-400 noisy is the unfiltered split.
cite: Table 1, paper; results/official/bin_bytes.json.

--- slide 4 ---
2 What is in them
In FineWeb-2 and HPLT, the Igbo and Yorùbá web is a foreign gadget blog.
FineWeb-2 · Igbo · share of tokens
ig.martech.zone 4.2
jw.org 4.1
androidsis.com 3.9
lifebogger.com 3.4
ig.cyclecopenhagen.dk 2.6
ig.eturbonews.com 2.4
electrikagid.ru 2.0
actualidadgadget.com 1.8
actualidadviajes.com 1.7
HPLT 2.0 · Yorùbá · share of tokens
yo.vessoft.com 4.6
jw.org 3.5
alaroye.org 3.0
yo.millionmakers.com 2.0
scribd.com 1.9
pdffox.com 1.7
blog.desdelinux.net 1.7
creativosonline.org 1.7
cite: results/official/corpus_profile.md, from the training sets of Table 3.

--- slide 5 ---
2 What is in them
One source text, three language paths, none of them written by a speaker.
[diagram]
cite: scripts/path_mt_hosts.tsv; construction.tex, §3.

--- slide 6 ---
2 What is in them
The two URL rules removed 29.5 % of the pages the language ID kept.
Rule, in the order it is applied Pages removed What it catches
Wikipedia infrastructure 227,279 Special: pages, Talk: pages, redlink stubs
machine translation, subdomain 643,759 ha. ig. yo. on a domain that is not Nigerian
machine translation, path 566,624 /ha/ /ig/ /yo/ on a host checked by hand
Gopher quality 798,483 word count, word length, symbol lines
Gopher repetition 382,677 duplicate lines, paragraphs, n-grams
too few stop words 26,937 WURA's rule; no Igbo list existed
1,210,383 pages matched by the two machine-translation rules 29.5% and 1,453,761 pages survive every rule
cite: Table A.1, gen/tab_funnel.tex; GlotLID v3 at p >= 0.3.

--- slide 7 ---
3 What we built
[image: page one of the NaijaWeb paper: title, authors, abstract]
Every number in this talk is in the paper, or in the file the paper cites.
AfriLang AI 2026 · PMLR volume 314
cite: Lazzaroni, Moluga & Lasser, NaijaWeb, AfriLang AI 2026.

--- slide 8 ---
3 What we built
Four million pages become 856,317 documents and 527.4M tokens.
[image: funnel: 4,099,520 pages, 1,453,761 after filters, 660,984 after deduplication, 856,317 released]
cite: Figure 1, paper; per-language counts in Table A.1.

--- slide 9 ---
3 What we built
Two thirds of the release is Common Crawl, and Hausa is three quarters of it.
Source Share of tokens
Common Crawl, 30 snapshots 67.7%
re-crawl of 133 Nigerian sites 4.1%
FineWeb-2 documents we lacked 28.2%
Language Documents Million tokens
Hausa 716,639 395.4
Igbo 76,842 79.4
Yorùbá 62,836 52.6
total 856,317 527.4
4,258 sites, no site cap, no language quota. The selection is one classifier threshold, p &gt; 0.5.
The corpus is private until the paper is accepted. The classifier is released with it.
cite: Table 2, paper; results/official/builds/release_sizes.log.

--- slide 10 ---
4 The humans
Forty-two annotators, four keys, no key for machine translation.
[image: the annotation tool showing one Hausa document]
The tool, on a real Hausa page: the document, the counter, no URL.
the four keys
1 right language, good quality keep
2 right language, bad quality boilerplate, broken text
3 wrong language another language, or mostly English
4 not language gibberish, code, broken encoding
5,226 labels on 2,892 documents. The URL is never shown to the rater.
Fluent translated text reads as key 1.
cite: annotate/CODEBOOK.md; results/official/audit.md.

--- slide 11 ---
4 The humans
They agreed on 61 % of pairs, and one of them kept 2 % of what he saw.
Measurement Value What it covers
pairwise agreement, keep vs not keep 61.0% · κ 0.22 every pair of labels on the same document, all 42 raters
pairwise agreement, four keys 47.9% · κ 0.13 the same pairs, before collapsing the keys
binary agreement, trained raters 80.2% the 60-document-per-language overlap set only
one Yorùbá rater 1,005 labels · 2.1% keep against 52.1% for the other Yorùbá raters
The gold test set is 180 documents, labelled by majority: 129 of them unanimous.
cite: Table 3, paper; results/official/audit.json.

--- slide 12 ---
4 The humans
A small encoder learns their decision, and removes 30 % of Hausa, 42 % of Yorùbá.
Classifier
base model AfroXLMR-base
training documents 1,901
distinct hosts 771
agreement on 180 gold 81.1%
keep everything 61.7%
precision / recall 76.9 / 99.1
Language Agreement Tokens it drops
Hausa 86.7% 30.3%
Igbo 65.0% 22.6%
Yorùbá 91.7% 42.0%
Yorùbá keeps 53 of its 60 gold documents, so its precision rests on 7 negatives.
cite: Table 4, paper; results/official/classifier_test.json.

--- slide 13 ---
5 The test
Same model, same tokens, twelve held-out sets, five seeds.
Recipe
model 134.1M parameters, 12 layers, context 1,024
tokens per corpus 290,447,647
epochs ten, packed, non-overlapping
seeds five, per corpus
score bits per byte, lower is better
Source of the held-out sets What it is
exam AfriMMLU test questions with their choices
FLORES the FLORES-200 passages Belebele is built on
news MasakhaNEWS test split, headline and text
Wikipedia random articles from the 2023 dumps, seed 0
Each in Hausa, Igbo and Yorùbá, at most 500 documents per set.
cite: Table 5, paper; corpus/pretrain.py, corpus/heldout.py.

--- slide 14 ---
5 The test
The classifier is 0.023 ahead after one epoch and 0.005 ahead after ten.
[image: held-out bits per byte, classifier selection against a random sample, one and ten epochs]
cite: Figure 3, paper; results/official/M5_larry_vs_M3_random.md.

--- slide 15 ---
5 The test
Deduplicating across snapshots is worth twenty times the classifier.
[image: bits per byte saved by across-snapshot deduplication, per held-out set]
cite: Figure 2, paper; results/curves_pretrain/V{1,2,3}{o,d}_*.

--- slide 16 ---
5 The test
At equal tokens, ours has the lowest mean, and the other four are 0.14 behind.
[image: curves: held-out bits per byte over training, six corpora, ten epochs]
0.008 ahead of WURA.
0.14 to 0.16 ahead of the other four.
Five seeds per corpus; the bands are one standard deviation.
cite: Table 3 and Figure 4, paper; 12-set mean, final step.

--- slide 17 ---
5 The test
Against WURA we win eight sets, lose three, and cannot tell on one.
Held-out set where we do not win NaijaWeb WURA Gap Verdict
news_hau 0.9435 0.9417 -0.002 cannot tell
news_ibo 1.1468 1.0860 -0.061 loss
news_yor 1.1508 1.0830 -0.068 loss
wiki_yor 1.3474 1.2679 -0.080 loss
The other eight are wins, by 0.009 to 0.099; without the Wikipedia sets, 1.328 against 1.340.
WURA re-crawled the Nigerian news sites itself. Our news text comes from Common Crawl.
cite: Table 5, paper; results/official/C1....md, ten epochs, final step.

--- slide 18 ---
5 The test
Three numbers, and only one of them is the classifier.
29.5% of the pages the language ID kept are translated copies, removed by two URL rules
0.106 bits per byte from deduplicating across snapshots
0.005 bits per byte from selecting with the classifier
The editorial work is in the rules. The classifier is the most expensive part of the pipeline and buys the least.
cite: Slides 6, 14, 15; all figures from results/official/.

--- slide 19 ---
6 Limits
What this does not show.
180 gold documents, 129 of them unanimous.
Seven Yorùbá negatives carry its precision.
Igbo is 53.3 % Wikipedia; its slice is thin elsewhere.
The overlap sample is two Hausa hosts.
634 hosts checked by hand. The list does not travel.
cite: Limitations, paper; PLAN.md, open decisions.

--- slide 20 ---
6 Close
A corpus is an editorial decision about which pages count as the language, and the decision moves the loss.
856,317 documents, 527.4M tokens, three languages. Corpus and classifier released on acceptance.
ruggero.lazzaroni@uni-graz.at
