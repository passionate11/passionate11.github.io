---
permalink: /papers/spark/
title: "SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation"
description: "ICLR 2027 paper: SPARK formulates parametric knowledge control in RAG as latent participation policy learning, modulating layer-wise FFN contributions with <0.01% extra parameters while keeping the backbone LLM frozen."
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
author_profile: false
reading_page: true
paper_authors:
  - Ruochang Li
  - Pengcheng Huang
  - Zhenghao Liu
  - Yukun Yan
  - Huiyuan Xie
  - Yu Gu
  - Ge Yu
  - Maosong Sun
citation_fields:
  publication_date: "2027"
  conference_title: "International Conference on Learning Representations (ICLR 2027)"
  arxiv_id: "2606.27786"
  doi: "10.48550/arXiv.2606.27786"
citation_bibtex: "https://arxiv.org/bibtex/2606.27786v3"
---

# SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation

Ruochang Li\*, **Pengcheng Huang**\*, Zhenghao Liu†, Yukun Yan, Huiyuan Xie, Yu Gu, Ge Yu, Maosong Sun

**ICLR 2027**

[arXiv](https://arxiv.org/abs/2606.27786) · [Code](https://github.com/OpenBMB/SPARK) · [Lab Announcement](https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html) · [Training Data](/research-data/rag-participation-policy/) · [Hugging Face](https://huggingface.co/papers/2606.27786) · [ORKG](https://orkg.org/papers/R1994772) · [Full text (arXiv HTML)](https://arxiv.org/html/2606.27786)

SPARK studies how a retrieval-augmented language model handles conflicts between retrieved evidence and its parametric knowledge. Rather than editing parametric weights, a lightweight participation policy (<0.01% extra trainable parameters) dynamically modulates layer-wise FFN contributions during decoding while keeping the backbone LLM completely frozen.

## Key findings (ICLR 2027)

- **Method**: Formulates parametric knowledge control as latent participation policy learning optimized with a faithfulness-oriented reward, regulating FFN-mediated parametric knowledge step by step and layer by layer without updating backbone weights. [Source](https://arxiv.org/html/2606.27786v3)
- **Evaluation**: Tested across six MRQA datasets (HotpotQA, SearchQA, NewsQA, Natural Questions, TriviaQA, SQuAD) and out-of-domain ConfiQA (QA, multi-hop reasoning, multi-conflict) on Qwen3-0.6B/1.7B/8B, Llama-3.2-1B/3B, and Llama-3.1-8B.
- **Main results**: Outperforms baselines on both benchmark suites, leading the strongest baseline by **+3.49%** on average across MRQA while introducing **<0.01%** additional trainable parameters and preserving general capabilities on MMLU. [Lab Announcement](https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html)

## Adapting to reliable and misleading retrieval

| Approach | Where it intervenes |
| --- | --- |
| [ParamMute](https://doi.org/10.52202/085713-3356) | Identifies feed-forward layers associated with unfaithful answers and combines activation suppression with preference-based adaptation. |
| [FIDES](https://arxiv.org/abs/2606.05644) | Uses signals from the output, hidden representations, and prediction trajectory to set intervention strength during decoding. |
| [SPARK](https://arxiv.org/html/2606.27786v3#S4) | Learns a lightweight policy (<0.01% params) that modulates feed-forward contributions by layer and decoding step while keeping the backbone frozen. |

When comparing these interventions, distinguish inaccurate parametric memory with correct retrieved context from correct memory with misleading retrieved context. [Section 6.3](https://arxiv.org/html/2606.27786v3#S6.SS3) reports the cases separately. The papers use different conflict subsets and evaluation protocols.

## Earlier preprint

The first arXiv version was titled *SHIFT: Gate-Modulated Activation Steering for Knowledge Conflict Mitigation in Retrieval-Augmented Generation*. [Source](https://arxiv.org/abs/2606.27786v1)

DOI [10.48550/arXiv.2606.27786](https://doi.org/10.48550/arXiv.2606.27786) · [BibTeX]({{ page.citation_bibtex }}) · [Training data record](/research-data/rag-participation-policy/)

[Research guide on conflicts between model memory and retrieved evidence](/rag-knowledge-conflicts/)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/10.48550/arXiv.2606.27786",
  "headline": "SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation",
  "alternateName": "SHIFT: Gate-Modulated Activation Steering for Knowledge Conflict Mitigation in Retrieval-Augmented Generation",
  "description": "ICLR 2027 paper: SPARK formulates parametric knowledge control in RAG as latent participation policy learning, modulating layer-wise FFN contributions with <0.01% extra parameters while keeping the backbone LLM frozen.",
  "inLanguage": "en",
  "isPartOf": {
    "@type": "PublicationEvent",
    "name": "International Conference on Learning Representations (ICLR 2027)"
  },
  "author": [
    {"@type": "Person", "name": "Ruochang Li"},
    {"@type": "Person", "name": "Pengcheng Huang", "sameAs": "https://orcid.org/0009-0006-1236-5500"},
    {"@type": "Person", "name": "Zhenghao Liu"},
    {"@type": "Person", "name": "Yukun Yan"},
    {"@type": "Person", "name": "Huiyuan Xie"},
    {"@type": "Person", "name": "Yu Gu"},
    {"@type": "Person", "name": "Ge Yu"},
    {"@type": "Person", "name": "Maosong Sun"}
  ],
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "DOI",
    "value": "10.48550/arXiv.2606.27786"
  },
  "codeRepository": "https://github.com/OpenBMB/SPARK",
  "sameAs": [
    "https://arxiv.org/abs/2606.27786",
    "https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html"
  ],
  "mainEntityOfPage": "https://passionate11.github.io/papers/spark/",
  "datePublished": "2027"
}
</script>
