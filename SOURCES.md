# SOURCES — one entry per claim on the slides

Every number below was read from a file in this repository, on 2026-12-09. Where a slide states a
figure, the sentence that supports it is quoted with its file.

- **856,317 documents, 527.4M tokens, 4,258 sites.** `paper/gen/tab_corpus.tex`, row "Released
  corpus", and `paper/gen/tab_funnel.tex` (same counts). Per language: 716,639 hau / 395.4M,
  76,842 ibo / 79.4M, 62,836 yor / 52.6M.
- **67.7 % Common Crawl, 4.1 % re-crawl, 28.2 % FineWeb-2.** FACTS.md §13 and
  `paper/gen/numbers.tex` (`\RecipeCCSharePct`, `\RecipeRecrawlSharePct`, `\RecipeFoldSharePct`).
- **30 snapshots, 2,880,000 WET files, 4,099,520 pages, 7,459.0M tokens.** FACTS.md §1;
  `\CCSnapshots`, `\CCWetFiles`, `\FunnelRawDocs`.
- **Rules remove: wiki 227,279; MT subdomain 643,759; MT path 566,624; Gopher quality 798,483;
  Gopher repetition 382,677; stop words 26,937; kept 1,453,761.** `paper/gen/tab_funnel.tex`.
  "The first rule that fires is the one counted" (FACTS.md §2), so the counts are exact for what
  each rule took.
- **29.5 %.** (643,759 + 566,624) / 4,099,520 = 1,210,383 / 4,099,520 = 0.2952. Arithmetic on the
  two rows above.
- **Duplicates: 37,819 within a snapshot, 754,958 across snapshots, 660,984 unique.**
  `paper/gen/tab_funnel.tex`. The paper's own figure shows the sum as −792,777.
- **5,226 labels on 2,892 documents across 42 accounts.** FACTS.md §9; `results/official/audit.md`.
  This is the raw snapshot, volunteers included. The paper counts **three paid annotators per
  language** and reports only the 1,901 training documents and the 180 gold documents; the 10-minute
  deck uses the paper's framing and drops the 42-account numbers to a note.
- **Agreement 61.0 %, κ 0.22 (all pairs); 47.9 %, κ 0.13 (four keys).**
  `results/official/audit.md`, row "all".
- **80.7 % keep vs drop among the three trained raters**, on the 60 documents per language that all
  three labelled. Paper §4, verbatim. (FACTS.md §9 and the trained-annotations card say 80.2 % for
  the same set; the paper, which is what the slide quotes, says 80.7 %. Worth reconciling before
  the camera-ready.)
- **One Yorùbá rater: 1,005 labels at 2.1 % keep, others 52.1 %.** `\AuditTopAnnLabels`,
  `\AuditTopAnnKeep`, `\AuditOtherYorKeep`.
- **180 gold documents, 41 hosts, 129 unanimous.** FACTS.md §§8–9; README.md table.
- **Classifier: AfroXLMR-base, 1,901 documents, 771 hosts, 5 epochs, lr 2e-5, batch 16.**
  FACTS.md §8; `results/official/classifier_facts.json`.
- **81.1 % agreement (86.7 / 65.0 / 91.7), keep-all 61.7 %, precision 76.9, recall 99.1.**
  `\ClsTestRunAcc*` in `paper/gen/numbers.tex`; classifier.tex quotes the same run.
- **Drops 30.3 % of Hausa, 22.6 % of Igbo, 42.0 % of Yorùbá tokens.** `\ClsRemovedHau/Ibo/Yor`.
- **290,447,647 tokens per corpus, ten epochs, five seeds, 134.1M parameters.**
  FACTS.md §11; `\TwelveBudget`, `\PretrainParamsM`.
- **Classifier vs random: 1.4359 vs 1.4586 (+0.0227, 9/0/3) at one epoch; 1.3619 vs 1.3666
  (+0.0047, 5/3/4) at ten.** `results/official/M5_larry_vs_M3_random.md`, final-step sections.
- **Dedup at ten epochs: 1.3927 none, 1.3880 within, 1.2871 across; 3 seeds each.**
  `\DedupAbl*Ten`; FACTS.md §3. Every seed of "across" beats every seed of both others.
- **Six corpora at ten epochs: 1.302 / 1.310 / 1.440 / 1.449 / 1.454 / 1.464.**
  `paper/gen/tab_corpora.tex`; `results/official/C1_…md`.
- **Against WURA 8 wins / 3 losses / 1 cannot tell; losses on news_ibo, news_yor, wiki_yor.**
  `results/official/C1_…md`, ten-epoch table; FACTS.md §11 states 8/3/1.
- **Without Wikipedia: ours 1.328, WURA 1.340.** Same table, "mean of the 9 sets without wiki_*".
- **Top sites of FineWeb-2 and HPLT with shares.** `results/official/corpus_profile.md`, rows
  C3_fw2 (ibo, yor) and C5_hplt (yor).
- **634 hosts with the translated-path pattern, 33 kept by hand.** `\MTPathHosts`,
  `\MTPathHostsKept`, generated from `scripts/path_mt_hosts.tsv`. The paper says only "a manually
  screened keep list", so the slide cites the file.
- **Igbo 53.3 % ig.wikipedia.org.** Table A.3 of the paper (`\RecipeIgWikiPct`); README.md. Three
  different numbers exist and none is wrong: 53.3 % of released Igbo tokens are ig.wikipedia.org
  (Table A.3), 53.7 % of released Igbo tokens are any Wikipedia (Table A.4), 53.9 % of the Igbo in
  the 290.4M training set is ig.wikipedia.org (§7).
- **237.5 million people.** World Bank SP.POP.TOTL, Nigeria, 2025 = 237,527,782, typed by hand in
  `paper/main.tex` (`\NigeriaPopM`), read 2026-10-01.

## Claims this deck deliberately does not make

- It does not claim the corpus is the largest: MADLAD-400 noisy is larger in tokens before
  filtering (739.3M against 705.2M in our tokenizer). The paper's claim is "largest in total of the
  filtered corpora we compare", which is a different sentence.
- It does not claim the classifier works well. The paper's own number is 81.1 % agreement with 180
  gold documents, and the training effect at ten epochs is 0.005 bpb.
- It does not claim 29.5 % of the web in these languages is machine translation. It says the two
  URL rules removed that share of the pages GlotLID kept. There is no estimate of how much machine
  translation survives the rules.
- It does not quote machine-translated text. A live example was attempted
  (`yo.millionmakers.com`, 2026-12-09) and the site served English to the fetcher, so there was
  nothing honest to quote. `ig.martech.zone` did not resolve.
- It does not give per-language speaker counts. The paper says "tens of millions"; no figure was
  available in the repository to check.
- The 10-minute deck does not use the 42-account agreement numbers (61.0 %, κ 0.22), the 1,005-label
  Yorùbá account, or the top-site lists, all of which come from our own files rather than the paper.
  They are in `full-talk.html` with their file citations.
