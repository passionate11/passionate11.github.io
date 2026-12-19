---
permalink: /papers/expandr/
title: "ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance"
description: "ExpandR studies how a language model and a dense retriever can learn query expansion together. The retriever learns from queries augmented by the generator. The generator learns which expansions the retriever finds useful."
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
author_profile: false
reading_page: true
paper_authors:
  - Sijia Yao
  - Pengcheng Huang
  - Zhenghao Liu
  - Yu Gu
  - Yukun Yan
  - Shi Yu
  - Ge Yu
citation_fields:
  publication_date: "2025/11"
  arxiv_id: "2502.17057"
  doi: "10.18653/v1/2025.emnlp-main.963"
  conference_title: "Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing"
  firstpage: "19036"
  lastpage: "19054"
citation_bibtex: "https://aclanthology.org/2025.emnlp-main.963.bib"
---

# ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance

Sijia Yao, Pengcheng Huang, Zhenghao Liu, Yu Gu, Yukun Yan, Shi Yu, Ge Yu

**EMNLP 2025**

[Project Page](https://passionate11.github.io/ExpandR-project-page/) · [Proceedings](https://aclanthology.org/2025.emnlp-main.963/) · [arXiv](https://arxiv.org/abs/2502.17057) · [Code (MIT)](https://github.com/NEUIR/ExpandR) · [Open in Colab](https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb) · [Hugging Face](https://huggingface.co/papers/2502.17057) · [Interactive Explorer (HF Space)](https://huggingface.co/spaces/chengpingan/query-expansion-for-dense-retrieval) · [ORKG](https://orkg.org/papers/R1994776) · [Full text (arXiv HTML)](https://arxiv.org/html/2502.17057)

ExpandR studies how a language model and a dense retriever can learn query expansion together. The retriever learns from queries augmented by the generator. The generator learns which expansions the retriever finds useful. For the standalone visual overview, method walkthrough, and interactive 14-BEIR results, see the **[ExpandR Project Page](https://passionate11.github.io/ExpandR-project-page/)**.

## 30-second CPU quickstart & MIT release
{: #quickstart }

The official repository ([`NEUIR/ExpandR`](https://github.com/NEUIR/ExpandR), **MIT License**) provides both a 1-click **[Google Colab notebook](https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb)** and a 30-second local CPU FAISS expand-and-retrieve `--mock` demo paired with an automated 14-BEIR mean & Quora counterexample audit:

```bash
git clone https://github.com/NEUIR/ExpandR.git && cd ExpandR
pip install faiss-cpu numpy torch tqdm && pip install --no-deps -e src/beir
python examples/quickstart_expand_and_retrieve.py --mock && python tests/audit_beir14_quora.py
```

## How query expansion is trained

The retriever is trained contrastively on expanded queries. The language model is optimized with direct preference optimization using preferences informed by retrieval effectiveness and generation consistency. Training the two components together lets the expansion policy adapt to the ranking model. **Training and evaluation are strictly separated:** ExpandR is trained on the **E5** training corpus and evaluated zero-shot on **BEIR** ([Tables 1–2](https://arxiv.org/html/2502.17057v3#S4.T1)). [Source](https://aclanthology.org/2025.emnlp-main.963/)

## 14-BEIR results and the Quora counterexample
{: #beir-14-counterexample }

Across the 14 BEIR datasets (`nDCG@10` on a `0–100` point scale, [EMNLP 2025 Table 2](https://aclanthology.org/2025.emnlp-main.963.pdf#page=6)), jointly trained **ExpandR** improves mean `nDCG@10` over raw **AnchorDR** from **`38.39`** to **`49.28`**, improving on **13 of 14** datasets—with the largest gain on **NQ (`26.24 → 55.91`, `+29.67`)**—while degrading on **Quora (`83.49 → 79.34`, `−4.15`)**. Reporting the Quora counterexample alongside the mean prevents over-generalizing query expansion to duplicate-question matching scenarios where paraphrase drift hurts exact matching.

| BEIR dataset | Raw AnchorDR (`nDCG@10`) | ExpandR (`nDCG@10`) | Delta |
| --- | ---: | ---: | ---: |
| ArguAna | 29.50 | 49.16 | +19.66 |
| Climate-FEVER | 23.44 | 31.76 | +8.32 |
| CQADupStack | 30.30 | 35.18 | +4.88 |
| DBPedia | 33.58 | 40.73 | +7.15 |
| FEVER | 62.98 | 84.57 | +21.59 |
| FiQA | 24.04 | 34.17 | +10.13 |
| HotpotQA | 52.46 | 63.40 | +10.94 |
| NFCorpus | 31.23 | 32.13 | +0.90 |
| **NQ** | **26.24** | **55.91** | **+29.67** |
| **Quora (counterexample)** | **83.49** | **79.34** | **−4.15** |
| Scidocs | 16.57 | 16.82 | +0.25 |
| Scifact | 59.84 | 63.43 | +3.59 |
| Touche-2020 | 12.37 | 24.53 | +12.16 |
| Trec-COVID | 51.44 | 78.85 | +27.41 |
| **Mean (14 BEIR)** | **38.39** | **49.28** | **+10.89 (13/14 ↑)** |

### Fair 2×2 ablation matrix

Because the end-to-end jump from raw AnchorDR (`38.39`) to ExpandR (`49.28`) updates both the query expander and the dense retriever, it should not be cited as a single-component causal gain. A fair ablation holds corpus, qrels, backbone, negative sampling, and generation budget constant across a 2×2 grid plus an unexpanded baseline:

| Query expander | Dense retriever | What this cell isolates |
| --- | --- | --- |
| None (raw query) | Fixed | Unexpanded dense-retrieval baseline |
| Fixed (prompted LLM) | Fixed | Pure inference-time expansion (e.g., Query2doc-style setting) |
| Tuned (DPO) | Fixed | Effect of aligning expansion to a frozen retriever |
| Fixed (prompted LLM) | Tuned (contrastive) | Effect of retriever adaptation to unaligned expansions |
| Tuned (DPO) | Tuned (contrastive) | Full joint ExpandR adaptation |

For independent run-level evaluation, obtain BEIR qrels via [`ir_datasets`](https://ir-datasets.com/beir.html#beir/quora/test) and compute metrics via [`ir_measures`](https://ir-measur.es/en/latest/getting-started.html) (checking `0–1` vs. `0–100` scaling; do not rank `Recall@5` on other benchmarks alongside BEIR `nDCG@10`).

### Zero-dependency verification script (`evaleval/EEE_datastore`)

The published 14-BEIR rows for raw `AnchorDR` and `ExpandR` are indexed in the [`expandr-beir`](https://huggingface.co/datasets/evaleval/EEE_datastore/viewer/expandr-beir/sample) view of `evaleval/EEE_datastore` (pinned raw JSONs at commit `14425281bbd8692d7d729e4d72d3727fd5d2e01a`: [AnchorDR](https://huggingface.co/datasets/evaleval/EEE_datastore/raw/14425281bbd8692d7d729e4d72d3727fd5d2e01a/data/expandr-beir/yiqingx/AnchorDR/200e4949-8f73-4d32-aa55-8bf9cef16030.json), [ExpandR](https://huggingface.co/datasets/evaleval/EEE_datastore/raw/14425281bbd8692d7d729e4d72d3727fd5d2e01a/data/expandr-beir/chengpingan/ExpandR_Retriever/f0e0cdc7-9c5b-47e3-9e4b-bc49d60fc993.json)). Run the Python standard-library snippet below to verify the exact means, win count, and Quora counterexample:

```python
import json, urllib.request as request
from statistics import mean
url = "https://datasets-server.huggingface.co/first-rows?dataset=evaleval%2FEEE_datastore&config=expandr-beir&split=sample"
rows = [x["row"] for x in json.load(request.urlopen(url, timeout=20))["rows"]]
def scores(model):
    cells = [r for r in rows if r["model_id"] == model and r["metric_id"] == "ndcg_at_10"]
    assert len(cells) == 14 and all(r["metric_unit"] == "points" for r in cells)
    return {r["dataset_name"]: float(r["score"]) for r in cells}
a, b = scores("yiqingx/AnchorDR"), scores("chengpingan/ExpandR_Retriever")
assert a.keys() == b.keys() and len(a) == 14
d = {key: round(b[key]-a[key], 2) for key in a}
print(round(mean(a.values()), 2), round(mean(b.values()), 2), sum(v > 0 for v in d.values()))
print({k: v for k, v in d.items() if v <= 0})
```

Expected output: `38.39 49.28 13` and `{'BEIR / Quora': -4.15}`. This is a summary-level recomputation over published table values and does not support per-query statistical significance testing. Released training artifacts are documented at [query expansion preference pairs](/research-data/query-expansion-preferences/) and [dense retriever training examples](/research-data/dense-retriever-training/).

## Query expansion with a fixed or jointly trained retriever

| Approach | What is optimized |
| --- | --- |
| [Query2doc](https://aclanthology.org/2023.emnlp-main.585/) | A few-shot prompt generates a pseudo-document to expand the query, which is passed to a sparse or dense retriever. The expansion is applied without fine-tuning. |
| [ExpandR](https://arxiv.org/html/2502.17057#S3) | Expanded queries train the dense retriever contrastively. Retrieval effectiveness and response consistency inform the preference pairs used to train the expansion generator. |

For evidence on how retriever training and generator preference alignment contribute, see the [ExpandR ablations](https://arxiv.org/html/2502.17057#S5.SS2) and [BEIR results](https://aclanthology.org/2025.emnlp-main.963/). Compare the retriever and query representation used at evaluation time when reading results on query expansion.

## How does retrieval feedback reach the query generator?
{: #retrieval-feedback }

ExpandR uses document rankings to build preference pairs for the query generator. The generator learns from those pairs using direct preference optimization, and the retriever learns from a contrastive loss on expanded queries. DEPT studies an alternative in which the final retrieval loss also trains expansion. [ExpandR training objectives](https://arxiv.org/html/2502.17057#S3) · [DEPT on retrieval supervision](https://arxiv.org/html/2608.17632#Sx1.p3.1)

Wang and colleagues compared the approaches using Qwen3-4B-Instruct-2507 and LLaMA-3.2-3B-Instruct. Their ExpandR configuration uses separate generator and encoder instances of the same backbone. Use their paper for that controlled comparison and the EMNLP paper for the original released system. [DEPT experimental setup](https://arxiv.org/html/2608.17632#Sx4.SSx1.SSS0.Px3.p1.1) · [Original ExpandR results](https://aclanthology.org/2025.emnlp-main.963/)

## Earlier preprint

The arXiv preprint first appeared under the title *LLM-QE: Improving Query Expansion by Aligning Large Language Models with Ranking Preferences*. The EMNLP proceedings publish it as ExpandR. [Source](https://arxiv.org/abs/2502.17057v1)

DOI [10.18653/v1/2025.emnlp-main.963](https://doi.org/10.18653/v1/2025.emnlp-main.963) · [BibTeX]({{ page.citation_bibtex }})

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/10.18653/v1/2025.emnlp-main.963",
  "headline": "ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance",
  "description": "ExpandR studies how a language model and a dense retriever can learn query expansion together. The retriever learns from queries augmented by the generator. The generator learns which expansions the retriever finds useful.",
  "datePublished": "2025-11",
  "inLanguage": "en",
  "author": [{% for name in page.paper_authors %}{"@type": "Person", "name": {{ name | jsonify }}}{% unless forloop.last %}, {% endunless %}{% endfor %}],
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "DOI",
    "value": "10.18653/v1/2025.emnlp-main.963"
  },
  "sameAs": [
    "https://passionate11.github.io/ExpandR-project-page/",
    "https://aclanthology.org/2025.emnlp-main.963/",
    "https://arxiv.org/abs/2502.17057"
  ],
  "mainEntityOfPage": "https://passionate11.github.io/papers/expandr/"
}
</script>
