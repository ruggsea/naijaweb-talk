--- slide 1 ---
[image: (CS)² mark]
Complex Social & Computational Systems University of Graz
NaijaWeb: web text for Hausa, Igbo and Yorùbá.
527.4M tokens, with translated copies of foreign pages removed.
Ruggero Lazzaroni, Olaniyi Moluga, Jana Lasser · 10 December 2026
[image: University of Graz]
AfriLang AI 2026 · PMLR 314

--- slide 2 ---
01 Size
Five corpora cover these languages; the largest is 5 % larger than ours.
Corpus Million tokens Sites
MADLAD-400, noisy 739.3 —
NaijaWeb 705.2 3,464
FineWeb-2 491.9 14,182
HPLT 2.0, cleaned 292.6 11,686
MADLAD-400, clean 292.4 —
WURA 290.4 2,058
Same tokenizer, same deduplication for all six.
cite: Table 1 and Table 3, paper.

--- slide 3 ---
02 Contents
The top Igbo and Yorùbá sites in FineWeb-2 and HPLT are translated gadget blogs.
FINEWEB-2 · IGBO · % OF TOKENS
ig.martech.zone 4.2
jw.org 4.1
androidsis.com 3.9
lifebogger.com 3.4
ig.cyclecopenhagen.dk 2.6
ig.eturbonews.com 2.4
electrikagid.ru 2.0
actualidadgadget.com 1.8
HPLT 2.0 · YORÙBÁ · % OF TOKENS
yo.vessoft.com 4.6
jw.org 3.5
alaroye.org 3.0
yo.millionmakers.com 2.0
scribd.com 1.9
pdffox.com 1.7
blog.desdelinux.net 1.7
creativosonline.org 1.7
cite: results/official/corpus_profile.md; share of tokens in each training set.

--- slide 4 ---
02 Contents
Two URL rules removed 29.5 % of the pages the language ID kept.
Rule, in the order it is applied Pages removed What it catches
Wikipedia infrastructure 227,279 Special: pages, Talk: pages, redlink stubs
machine translation, subdomain 643,759 ha. / ig. / yo. subdomains of foreign hosts
machine translation, path 566,624 /ha/ /ig/ /yo/ paths on 634 hosts, 33 kept
Gopher quality and repetition 1,181,160 word count, symbol lines, duplicate n-grams
too few stop words 26,937 WURA's rule; no Igbo list existed
1,210,383 pages matched by the two machine-translation rules 29.5% 1,453,761 survive every rule
cite: Table A.1, paper; GlotLID v3 at p ≥ 0.3.

--- slide 5 ---
03 Corpus
4,099,520 pages become 856,317 documents and 527.4M tokens.
[image: funnel: 4,099,520 pages, 1,453,761 after filters, 660,984 after deduplication, 856,317 released]
4,258 sites: 67.7 % Common Crawl, 4.1 % re-crawl, 28.2 % FineWeb-2.
cite: Figure 1 and Table A.3, paper.

--- slide 6 ---
04 Humans
Four keys, none of them for machine translation.
[image: the annotation tool showing one Hausa document]
The tool, on a real Hausa page.
Key
1 right language, good quality keep
2 right language, bad quality boilerplate, broken text
3 wrong language another language, mostly English
4 not language gibberish, code, broken encoding
Classifier
three paid annotators per language 1,901 documents, 771 hosts
gold set 180 documents, 41 hosts
agreement with the raters 81.1% (61.7 keep all)
tokens dropped 30.3 / 22.6 / 42.0%
cite: §4 and Appendix E, paper; results/official/classifier_facts.json.

--- slide 7 ---
05 Test
Equal tokens, ten epochs: 1.3018 against WURA’s 1.3097.
[image: curves: held-out bits per byte over training, six corpora, ten epochs]
0.14 to 0.16 lower than the other four.
8 of 12 sets won against WURA; news_ibo, news_yor and wiki_yor lost.
290,447,647 tokens each, five seeds, bits per byte.
cite: Table 3 and Figure C.1, paper; per set in Table B.1.

--- slide 8 ---
05 Test
Deduplication gains 0.106 bits per byte; the classifier gains 0.005.
Step Effect Measured
machine-translation rules 29.5% of the pages the language ID kept
deduplication across snapshots 0.106 bits per byte, against no deduplication, ten epochs
classifier selection 0.005 bits per byte, against a random sample, ten epochs
cite: Slide 4; Figure 2; results/official/M5_larry_vs_M3_random.md.

--- slide 9 ---
06 Limits
What this does not show.
One model, one measure, no downstream task.
180 gold documents. Yorùbá is nearly all keep.
URL rules only: some machine translation passes.
634 hosts, reviewed by hand. The list does not travel.
cite: §7, paper.

--- slide 10 ---
06 Close
856,317 documents, 527.4M tokens, 4,258 sites. Corpus and classifier released on acceptance.
pipeline github.com/ruggsea/naijaweb-release
dataset idealab-cs2/naijaweb
ruggero.lazzaroni@uni-graz.at
[image: (CS)² mark]
Complex Social & Computational Systems
[image: University of Graz]
