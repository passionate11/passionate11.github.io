---
permalink: /papers/memorycard/
title: "MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering"
description: "MemoryCard is a training-free, question-agnostic video-memory framework that converts long videos into event-level multimodal Memory Cards and retrieves 44 multi-resolution cards (+3.3% visual tokens for 5.5x event coverage) in temporal order."
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
author_profile: false
reading_page: true
paper_authors:
  - Qing Yang
  - Pengcheng Huang
  - Xinze Li
  - Zhenghao Liu
  - Yukun Yan
  - Yu Gu
  - Ge Yu
  - Gang Li
  - Maosong Sun
citation_fields:
  publication_date: "2026/10"
  arxiv_id: "2606.05917"
  doi: "10.18653/2026.emnlp-main.553"
  conference_title: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
  firstpage: "12687"
  lastpage: "12709"
citation_bibtex: "https://aclanthology.org/2026.emnlp-main.553.bib"
---

# MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering

Qing Yang, Pengcheng Huang, Xinze Li, Zhenghao Liu, Yukun Yan, Yu Gu, Ge Yu, Gang Li, Maosong Sun

**EMNLP 2026 (Main)**

[Project Page](https://neuir.github.io/MemoryCard/) · [Proceedings](https://aclanthology.org/2026.emnlp-main.553/) · [Presentation Video](https://aclanthology.org/2026.emnlp-main.553.mp4) · [arXiv:2606.05917](https://arxiv.org/abs/2606.05917) · [Code (MIT)](https://github.com/NEUIR/MemoryCard) · [Open in Colab](https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb) · [Interactive Explorer (HF Space)](https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression) · [HF Dataset](https://huggingface.co/datasets/chengpingan/long-video-qa-memory-compression-results) · [ModelScope](https://modelscope.cn/datasets/pingan1112321/long-video-qa-memory-compression-results) · [Kaggle Dataset](https://www.kaggle.com/datasets/burkina/memorycard-long-video-qa-results) · [Kaggle Notebook](https://www.kaggle.com/code/burkina/starter-memorycard-multimodal-budget-latency) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25411830) · [Full text (arXiv HTML)](https://arxiv.org/html/2606.05917)

MemoryCard ([arXiv:2606.05917](https://arxiv.org/abs/2606.05917), [EMNLP 2026 Main](https://aclanthology.org/2026.emnlp-main.553/)) is a **training-free, question-agnostic video-memory augmentation framework** for long-video question answering. Instead of repeatedly sampling isolated frames for each query, MemoryCard self-reads a long video and its aligned speech transcript once, organizes it into event-level **Memory Cards** that render visual keyframes together with topic gists, temporal spans, and midpoint-aligned ASR captions as unified images, and retrieves multi-resolution cards in chronological order at inference time. For the visual walkthrough, all seven paper figures, and the official presentation video, see the **[MemoryCard Project Page](https://neuir.github.io/MemoryCard/)** and the **[EMNLP 2026 presentation video](https://aclanthology.org/2026.emnlp-main.553.mp4)**.

## 30-second CPU quickstart & MIT release
{: #quickstart }

The official repository ([`NEUIR/MemoryCard`](https://github.com/NEUIR/MemoryCard), **MIT License**) provides a 1-click **[Google Colab notebook](https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb)**, a live **[Hugging Face Space](https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression)**, and a deterministic zero-GPU CPU demo (`memorycard-demo`, pure `pillow` + `numpy`, no video download or API key required) that executes ASR punctuation merging, self-read session sanitization (16 sessions / 128 cards), strict midpoint ASR alignment, `120 px`-header JPEG card rendering, and `4H+8M+32L` multi-resolution temporal retrieval in under 2 seconds:

```bash
git clone https://github.com/NEUIR/MemoryCard.git && cd MemoryCard
pip install -e . && memorycard-demo
```

Verified result tables, ablations, runtime benchmarks, and synthetic card schemas (MIT, with no redistribution of third-party benchmark videos) are archived at [Zenodo `10.5281/zenodo.25411830`](https://doi.org/10.5281/zenodo.25411830) and mirrored on [Hugging Face](https://huggingface.co/datasets/chengpingan/long-video-qa-memory-compression-results), [ModelScope](https://modelscope.cn/datasets/pingan1112321/long-video-qa-memory-compression-results), and [Kaggle](https://www.kaggle.com/datasets/burkina/memorycard-long-video-qa-results) (with an executable [Kaggle budget & latency analysis notebook](https://www.kaggle.com/code/burkina/starter-memorycard-multimodal-budget-latency)); see the [structured data record](/research-data/long-video-qa-memory-compression-results/).

## How MemoryCard compresses and retrieves long videos

1. **Timestamped speech extraction**: Extracts audio and runs `Qwen3-ASR-1.7B` with `Qwen3-ForcedAligner-0.6B` to produce punctuation-merged timestamped utterances.
2. **Question-agnostic self-read & unified card rendering**: A self-read VLM (`Qwen3-VL-8B-Instruct`) partitions $[0, T]$ into $J \in [16, 32]$ contiguous semantic sessions with a 128-keyframe pool budget and assigns ASR segments by strict midpoint membership ($\text{mid} \in [b_i, e_i)$) so transcripts never bleed across session boundaries. Each keyframe is rendered as a JPEG Memory Card (`slot_XXXX_kf_YY.jpg`) with a `120 px` header burning in temporal span, event topic, and heard speech directly onto the image—delivering multimodal cues to frozen VLMs with **zero extra text tokens**.
3. **Question-aware 3-tier resolution retrieval & temporal reordering**: `LongCLIP-L` retrieves 44 Memory Cards per question and allocates **`4 High (W/2) + 8 Medium (W/4) + 32 Low (W/8)`** resolutions, then restores original chronological order before answering. Under Eq. (13), $4 \cdot 1 + 8 \cdot \frac{1}{4} + 32 \cdot \frac{1}{16} = 8$ high-resolution frame equivalents (**2,852** visual tokens vs. **2,760** for 8 uniform high-res frames = **+3.3% visual-token budget** for **5.5×** more event cards).

## Verified Table 1 results (frozen answering backbones)
{: #table-1 }

Across **Video-MME**, **MLVU**, and **LongVideoBench** (EMNLP 2026 Table 1, accuracy %), MemoryCard consistently improves three frozen VLM backbones without fine-tuning, reaching up to a **+21.8% relative improvement** on MLVU (`57.0 → 69.4`, `+12.4` points on `MiniCPM-V-4.5`):

| Method | Size | Frames / Cards | Video-MME Overall | Short | Medium | Long | MLVU | LongVideoBench |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Qwen2-VL (8 frames) | 7B | 8 | 53.7 | 65.0 | 50.7 | 45.3 | 56.9 | 53.5 |
| **Qwen2-VL + MemoryCard** | 7B | **4+8+32** | **60.5** (+6.8) | **69.7** | **61.0** | **50.9** | **65.7** (+8.8) | **58.4** (+4.9) |
| Qwen3-VL (8 frames) | 8B | 8 | 57.4 | 68.8 | 53.1 | 50.2 | 57.2 | 56.3 |
| **Qwen3-VL + MemoryCard** | 8B | **4+8+32** | **64.7** (+7.3) | **72.2** | **64.8** | **54.7** | **66.5** (+9.3) | **60.1** (+3.8) |
| MiniCPM-V-4.5 (8 frames) | 8B | 8 | 59.9 | 69.6 | 58.2 | 52.0 | 57.0 | 55.6 |
| **MiniCPM-V-4.5 + MemoryCard** | 8B | **4+8+32** | **67.2** (+7.3) | **76.0** | **67.6** | **58.0** | **69.4** (+12.4) | **62.0** (+6.4) |

### Key ablations (Tables 2, 7, 12 & 13, `Qwen3-VL-8B`)

- **Multimodal card rendering vs. retrieval baselines**: Raw-frame retrieval scores `60.8 / 64.9 / 57.2` (Video-MME / MLVU / LongVideoBench); adding raw ASR text reaches `62.2 / 65.3 / 58.2` (Table 7); unrendered MemoryCard reaches `62.6 / 65.5 / 58.6`; full rendered **MemoryCard** reaches **`64.7 / 66.5 / 60.1`**. Removing speech transcripts (`61.3`), topic (`62.7`), or temporal span (`63.1`) each lowers Video-MME accuracy (Table 2).
- **3-tier resolution allocation (Table 12)**: At nearly identical visual-token cost, `R4` (`4H+8M+32L`, 44 cards, 2,852 tokens) beats `R1` (`8H+0M+0L`, 8 cards, 2,760 tokens) by `+4.3 / +3.0 / +3.5` points (`64.7 / 66.5 / 60.1` vs. `60.4 / 63.5 / 56.6`).
- **Chronological reordering (Table 13)**: Restoring temporal order outperforms retrieval-rank ordering on all three backbones on Video-MME (`Qwen2-VL` `60.5 vs. 58.4`; `Qwen3-VL` `64.7 vs. 61.9`; `MiniCPM-V-4.5` `67.2 vs. 64.6`).

## Latency breakdown & break-even analysis
{: #latency }

Keep **one-time offline memory construction** separate from **online per-question QA latency** (Tables 5–6, Video-MME, `Qwen3-VL-8B`):

| Stage / Setting | Latency | Notes |
| --- | ---: | --- |
| Offline Stage 1: ASR + Forced Alignment | 32.9 s / video | Run once per video |
| Offline Stage 2a: Semantic Segmentation | 80.3 s / video | Question-agnostic self-read |
| Offline Stage 2b: Gist & Keyframe Selection | 145.2 s / video | 128-keyframe pool allocation |
| Offline Stage 2c: Memory Card Rendering | 4.7 s / video | `120 px` multimodal header JPEGs |
| **Total One-Time Offline Construction** | **263.1 s / video** | Reusable across all queries on that video |
| **MemoryCard Online QA (per question)** | **8.75 s / question** | `47.2 ms` LongCLIP-L retrieval + `8.7 s` answering (**4.5× faster** online) |
| Direct Video Baseline (per question) | 39.7 s / question | Re-encodes video per question |

Because Memory Cards are constructed once per video without knowing future questions, total amortized runtime breaks even against Direct Video at approximately **9 questions per video** ($263.1 / (39.7 - 8.75) \approx 8.5$), making MemoryCard especially advantageous for multi-query long-video QA.

## Official citation (EMNLP 2026 Main)
{: #citation }

Use the official ACL Anthology EMNLP 2026 Main BibTeX (preserving the exact 9-author sequence):

```bibtex
@inproceedings{yang-etal-2026-memorycard,
    title = "{M}emory{C}ard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering",
    author = "Yang, Qing  and
      Huang, Pengcheng  and
      Li, Xinze  and
      Liu, Zhenghao  and
      Yan, Yukun  and
      Gu, Yu  and
      Yu, Ge  and
      Li, Gang  and
      Sun, Maosong",
    editor = "Lee, Hung-Yi  and
      Dev, Sunipa  and
      Li, Junyi Jessy  and
      Elliott, Desmond",
    booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
    month = oct,
    year = "2026",
    address = "Budapest, Hungary",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.emnlp-main.553/",
    doi = "10.18653/2026.emnlp-main.553",
    pages = "12687--12709",
    ISBN = "979-8-89176-459-0"
}
```

[EMNLP proceedings BibTeX]({{ page.citation_bibtex }}) · [DOI 10.18653/2026.emnlp-main.553](https://doi.org/10.18653/2026.emnlp-main.553) · [Presentation Video (MP4)](https://aclanthology.org/2026.emnlp-main.553.mp4)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/10.18653/2026.emnlp-main.553",
  "headline": "MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering",
  "description": "MemoryCard is a training-free, question-agnostic video-memory framework that converts long videos into event-level multimodal Memory Cards and retrieves 44 multi-resolution cards (+3.3% visual tokens for 5.5x event coverage) in temporal order.",
  "datePublished": "2026-10",
  "inLanguage": "en",
  "author": [{% for name in page.paper_authors %}{"@type": "Person", "name": {{ name | jsonify }}}{% unless forloop.last %}, {% endunless %}{% endfor %}],
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "DOI",
    "value": "10.18653/2026.emnlp-main.553"
  },
  "sameAs": [
    "https://neuir.github.io/MemoryCard/",
    "https://aclanthology.org/2026.emnlp-main.553/",
    "https://aclanthology.org/2026.emnlp-main.553.mp4",
    "https://arxiv.org/abs/2606.05917",
    "https://doi.org/10.5281/zenodo.25411830"
  ],
  "mainEntityOfPage": "https://passionate11.github.io/papers/memorycard/"
}
</script>
