---
permalink: /papers/longmab-po/
title: "Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization"
description: "LongMab uses multi-armed bandit sampling to construct preference pairs for long-context language models. A context is divided into chunks, and each chunk is treated as a bandit arm."
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
author_profile: false
reading_page: true
paper_authors:
  - Shaohua Duan
  - Pengcheng Huang
  - Xinze Li
  - Zhenghao Liu
  - Xiaoyuan Yi
  - Yukun Yan
  - Shuo Wang
  - Yu Gu
  - Ge Yu
  - Maosong Sun
citation_fields:
  publication_date: "2026/07"
  arxiv_id: "2508.13993"
  doi: "10.18653/v1/2026.acl-long.161"
  conference_title: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
  firstpage: "3559"
  lastpage: "3575"
citation_bibtex: "https://aclanthology.org/2026.acl-long.161.bib"
---

# Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization

Shaohua Duan, Pengcheng Huang, Xinze Li, Zhenghao Liu, Xiaoyuan Yi, Yukun Yan, Shuo Wang, Yu Gu, Ge Yu, Maosong Sun

**ACL 2026 (Main, Oral)**

[Project Page](https://passionate11.github.io/LongMab-PO-project-page/) · [Proceedings](https://aclanthology.org/2026.acl-long.161/) · [arXiv v2](https://arxiv.org/abs/2508.13993v2) · [Code (MIT)](https://github.com/NEUIR/LongMab-PO) · [Open in Colab](https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb) · [Hugging Face](https://huggingface.co/papers/2508.13993) · [Interactive Explorer (HF Space)](https://huggingface.co/spaces/chengpingan/long-context-preference-optimization) · [HF Results Dataset](https://huggingface.co/datasets/chengpingan/long-context-dpo-bandit-sampling-results) · [ModelScope](https://modelscope.cn/datasets/pingan1112321/long-context-dpo-bandit-sampling-results) · [Kaggle Dataset](https://www.kaggle.com/datasets/burkina/longmab-po-long-context-dpo-results) · [Kaggle Notebook](https://www.kaggle.com/code/burkina/starter-longmab-po-ucb-bandit-analysis) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25411818) · [ORKG](https://orkg.org/papers/R1994780) · [Full text (arXiv HTML)](https://arxiv.org/html/2508.13993)

LongMab uses multi-armed bandit sampling to construct preference pairs for long-context language models. A context is divided into chunks, and each chunk is treated as a bandit arm. For the visual framework overview, interactive UCB chunk-arm rollout playground, and complete verified tables across 5 benchmarks + LV-Eval (16k–128k), see the **[LongMab-PO Project Page](https://passionate11.github.io/LongMab-PO-project-page/)**.

## 30-second CPU quickstart & MIT release
{: #quickstart }

The official repository ([`NEUIR/LongMab-PO`](https://github.com/NEUIR/LongMab-PO), **MIT License**) provides a 1-click **[Google Colab notebook](https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb)** and a 30-second zero-GPU local CLI (`longmab-demo`) running the real `UCBChunkSampler` against `w/o Init.` and `w/o UCB` baselines and printing the constructed DPO preference pair:

```bash
git clone https://github.com/NEUIR/LongMab-PO.git && cd LongMab-PO
pip install -e . && longmab-demo
```

Verified benchmark tables (Tables 1–11), ablation sweeps, and synthetic bandit fixtures (MIT) are archived at [Zenodo `10.5281/zenodo.25411818`](https://doi.org/10.5281/zenodo.25411818) and mirrored on [Hugging Face](https://huggingface.co/datasets/chengpingan/long-context-dpo-bandit-sampling-results), [ModelScope](https://modelscope.cn/datasets/pingan1112321/long-context-dpo-bandit-sampling-results), and [Kaggle](https://www.kaggle.com/datasets/burkina/longmab-po-long-context-dpo-results) (with an executable [Kaggle UCB analysis notebook](https://www.kaggle.com/code/burkina/starter-longmab-po-ucb-bandit-analysis)). Pre-trained merged checkpoints (`Llama-3.1-8B-Instruct-LongMab-PO` and `Qwen-2.5-7B-Instruct-LongMab-PO`) are hosted in the [Hugging Face Model Collection](https://huggingface.co/collections/rocketduan/longmab-po-68a7241776ad26006038efa3).

## How the sampling works

During rollouts, an upper-confidence-bound policy balances exploring under-sampled chunks and selecting chunks with higher estimated rewards. Feedback from the generated responses updates the chunk estimates. The sampled responses are then used to build pairs for direct preference optimization. [Source](https://arxiv.org/html/2508.13993v2)

## MuSiQue UCB ablation and fair attribution
{: #ucb-ablation }

To isolate the contribution of bandit-guided chunk selection from general DPO fine-tuning, compare full `LongMab-PO` against the ablation without UCB (`w/o UCB`) on **Llama-3.1-8B-Instruct / MuSiQue** ([Table 2](https://arxiv.org/html/2508.13993v2#S4.T2)):

| Configuration (Llama-3.1-8B-Instruct, MuSiQue) | SubEM ↑ | F1 ↑ |
| --- | ---: | ---: |
| LongMab-PO w/o UCB | 42 | 47.62 |
| **LongMab-PO (full)** | **50** | **52.15** |

Do not attribute the total gap over an untuned vanilla backbone solely to UCB—report the matched-budget `w/o UCB` comparison above. Training-time chunk selection for preference-pair construction is also distinct from inference-time RAG and does not imply an expanded context window. For browsable multi-hop results across Llama and Qwen backbones, see [`longmab-multihop`](https://huggingface.co/datasets/evaleval/EEE_datastore/viewer/longmab-multihop/sample) (note that `w/o UCB` is in Table 2 of the paper) and the [released preference pairs](/research-data/long-document-preference-pairs/).

## What the experiments evaluate

The paper evaluates sample construction and downstream performance across five long-context QA benchmarks (MuSiQue, 2WikiMultihopQA, MultiFieldQA-En, NarrativeQA, and InfiniteBench En.QA; 1,101 samples total) plus LV-Eval length extrapolation up to 128k tokens. On the 5-benchmark average (Table 1), **LongMab-PO** improves `Llama-3.1-8B-Instruct` from `33.23 / 41.03` (Vanilla) to **`40.95 / 47.43`** (SubEM / F1, `+7.72 / +6.40`) and `Qwen-2.5-7B-Instruct` from `32.03 / 33.29` to **`37.06 / 42.26`** (`+5.03 / +8.97`), with matched-budget ablations in Table 2 confirming both probe initialization and UCB exploration. [Source](https://aclanthology.org/2026.acl-long.161/)

## Constructing preference pairs for long-context DPO

| Approach | How it constructs preferences |
| --- | --- |
| [LongReward](https://aclanthology.org/2025.acl-long.187/) | Scores candidate responses with an LLM that assesses helpfulness, logicality, faithfulness, and completeness. |
| [LOGO](https://proceedings.mlr.press/v267/tang25j.html) | Constructs long-context preference data using position synthesis and trains with reference-free preference optimization. |
| [LongMab-PO](https://arxiv.org/html/2508.13993v2#S3) | Treats document chunks as bandit arms and adapts which chunks to sample during response generation, then uses those responses to construct DPO pairs. |

[Section 4](https://arxiv.org/html/2508.13993v2#S4) describes the comparison settings. [Section 5](https://arxiv.org/html/2508.13993v2#S5) separates downstream long-context QA results from ablations on candidate sampling and preference data construction.

## Published citation (ACL 2026, 10 authors)
{: #citation }

The ACL 2026 proceedings record and [arXiv v2](https://arxiv.org/abs/2508.13993v2) list the complete **10-author** sequence (earlier v1 preprints and some repository snippets omit updated co-authors). Use the formal ACL 2026 proceedings BibTeX below:

```bibtex
@inproceedings{duan-etal-2026-chunks,
    title = "Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context {LLM} Preference Optimization",
    author = "Duan, Shaohua  and
      Huang, Pengcheng  and
      Li, Xinze  and
      Liu, Zhenghao  and
      Yi, Xiaoyuan  and
      Yan, Yukun  and
      Wang, Shuo  and
      Gu, Yu  and
      Yu, Ge  and
      Sun, Maosong",
    editor = "Liakata, Maria  and
      Moreira, Viviane P.  and
      Zhang, Jiajun  and
      Jurgens, David",
    booktitle = "Proceedings of the 64th Annual Meeting of the {A}ssociation for {C}omputational {L}inguistics (Volume 1: Long Papers)",
    month = jul,
    year = "2026",
    address = "San Diego, California, United States",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.acl-long.161/",
    doi = "10.18653/v1/2026.acl-long.161",
    pages = "3559--3575",
    ISBN = "979-8-89176-390-6"
}
```

[ACL proceedings BibTeX]({{ page.citation_bibtex }}) · [DOI 10.18653/v1/2026.acl-long.161](https://doi.org/10.18653/v1/2026.acl-long.161)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/10.18653/v1/2026.acl-long.161",
  "headline": "Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization",
  "description": "LongMab uses multi-armed bandit sampling to construct preference pairs for long-context language models. A context is divided into chunks, and each chunk is treated as a bandit arm.",
  "datePublished": "2026-07",
  "inLanguage": "en",
  "author": [{% for name in page.paper_authors %}{"@type": "Person", "name": {{ name | jsonify }}}{% unless forloop.last %}, {% endunless %}{% endfor %}],
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "DOI",
    "value": "10.18653/v1/2026.acl-long.161"
  },
  "sameAs": [
    "https://passionate11.github.io/LongMab-PO-project-page/",
    "https://aclanthology.org/2026.acl-long.161/",
    "https://arxiv.org/abs/2508.13993",
    "https://doi.org/10.5281/zenodo.25411818"
  ],
  "mainEntityOfPage": "https://passionate11.github.io/papers/longmab-po/"
}
</script>
