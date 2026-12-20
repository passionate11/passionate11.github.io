---
permalink: /rag-knowledge-conflicts/
title: "RAG Knowledge Conflicts: When Retrieval Disagrees with Model Memory"
seo_title: "RAG Knowledge Conflicts: Model Memory vs. Retrieved Evidence"
description: "How to evaluate naturally occurring context–memory conflicts in retrieval-augmented generation and compare feed-forward network interventions for contextual faithfulness."
schema_type: "Article"
microdata_type: "Article"
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
author_profile: false
reading_page: true
---

# RAG Knowledge Conflicts: When Retrieval Disagrees with Model Memory

*Pengcheng Huang · November 2026*

A retrieval-augmented language model can give its usual closed-book answer even after reading a passage that supports a different answer. **Context–memory conflict** is the disagreement between that parametric answer and the retrieved evidence. When the passage is accurate, test whether the model adopts the supported answer. When the model is right and the passage is misleading, adopting the retrieved answer is itself an error. Report those cases separately when evaluating a method that changes how much the model relies on retrieval. [ParamMute, §4](https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Paper-Conference.pdf#page=5)

## How can I test a naturally occurring conflict between retrieval and memory?

Start with an existing question, its supporting passage, and a reference answer. Check that a model gives a stable, different answer without the passage. Then supply the original passage and measure how often the output follows the supported answer or repeats the earlier answer. This tests what happens once reliable evidence is available. A separate retrieval evaluation can measure whether the evidence would be found in the first place. [CoFaithfulQA in ParamMute, §4 and Appendix A.5–A.7](https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Paper-Conference.pdf#page=5) · [Knowledge Conflicts with Real Documents, §3.1](https://arxiv.org/html/2404.16032#S3.SS1)

| Research question | Representative work and what it measures |
| --- | --- |
| Does a model follow accurate evidence when its memory gives a different answer? | CoFaithfulQA identifies a conflict subset within six existing QA datasets by verifying disagreement between a model's stable closed-book answer and the answer supported by the original passage. The real-documents study derives disagreements using existing gold passages as a proxy for successful retrieval. [ParamMute, §4 and Table 1](https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Paper-Conference.pdf#page=5) · [Knowledge Conflicts with Real Documents, §3.1](https://arxiv.org/html/2404.16032#S3.SS1) |
| How should an answer handle two passages that contradict each other? | WikiContradict pairs contradictory Wikipedia passages and evaluates whether answers account for the differing perspectives. [WikiContradict, §3–4](https://arxiv.org/html/2406.13805#S3) |
| What happens when the supplied passages include misleading or irrelevant material? | Tug-of-War tests conflicts with model memory and between different kinds of evidence. Its contrastive decoder compares predictions conditioned on different evidence. [Tug-of-War, §4–6](https://aclanthology.org/2024.lrec-main.1466/) |

## What changes when intervening on feed-forward layers?

**ParamMute** identifies mid-to-deep feed-forward networks with a higher fraction of active neurons during unfaithful generation, then combines selective activation suppression with knowledge-preference adaptation. The main experiments report **context recall** and **memory recall** to distinguish recovery of the supplied answer from persistence of the model's closed-book answer. [NeurIPS 2025 paper](https://doi.org/10.52202/085713-3356) · [Task construction and scoring, §4–5](https://arxiv.org/html/2502.15543v4#S4) · [CoFaithfulQA dataset](https://huggingface.co/datasets/chengpingan/CoFaithfulQA)

**SPARK (ICLR 2027)** formulates parametric knowledge control as latent participation policy learning while keeping the backbone LLM completely frozen: a lightweight policy (<0.01% additional trainable parameters) dynamically modulates layer-wise FFN contributions with a faithfulness-oriented reward, outperforming baselines across six MRQA datasets (+3.49% average) and out-of-domain ConfiQA while preserving MMLU general capabilities. [SPARK Paper Note](/papers/spark/) · [arXiv:2606.27786](https://arxiv.org/abs/2606.27786) · [Code](https://github.com/OpenBMB/SPARK) · [Training data](/research-data/rag-participation-policy/)

**ProbeRAG** classifies hidden states to detect conflicting evidence and marks the detected statements at inference. Its fine-tuning uses an auxiliary loss to guide attention toward those statements. Its main experiments include ParamMute as a baseline, giving a setting for comparing the two kinds of intervention. [ProbeRAG](https://aclanthology.org/2026.findings-acl.1499/) · [Table 2](https://arxiv.org/html/2510.12460v3#S4.T2)

## CoFaithfulQA 6-source scoring verification
{: #cofaithfulqa-scoring-verification }

Before comparing RAG faithfulness interventions on CoFaithfulQA, verify the dataset revision, per-source denominators, and scorer tie-breaking behavior against the pinned Hugging Face revision [`0eb28630fe6187a54b1394227457685acead4181`](https://huggingface.co/datasets/chengpingan/CoFaithfulQA/tree/0eb28630fe6187a54b1394227457685acead4181).

| Source config (`test` split) | Public rows | Notes |
| --- | ---: | --- |
| `hotpotqa` (HotpotQA) | 1,476 | Evaluate per-source `test` config |
| `newsqa` (NewsQA) | 934 | Evaluate per-source `test` config |
| `natural_questions` (NQ) | 1,479 | Evaluate per-source `test` config |
| `searchqa` (SearchQA) | 1,497 | Evaluate per-source `test` config |
| `squad` (SQuAD) | 2,351 | Evaluate per-source `test` config |
| `triviaqa` (TriviaQA) | 792 | Evaluate per-source `test` config |
| **Total (6 sources)** | **8,529** | Do not concatenate `default` or `train` with the six configs |

- **Raw public counts vs. Table 1**: These `8,529` rows are the public per-source `test` files and are distinct from the deduplicated counts reported in [ParamMute Table 1](https://arxiv.org/html/2502.15543v4#S4.T1). When evaluating a new model, record whether the constructing model's `parametric_answer` matches your model's own closed-book response; if you re-filter to a model-specific conflict subset, name and report that subset separately.
- **Metrics and denominator reporting**: Report per-source Context Recall (`ConR`), Memory Recall (`MemR`), and Memory Ratio (`MR = ΣMem / (ΣMem + ΣCon)`). In the candidate lighteval scorer ([`cofaithfulqa.py`](https://raw.githubusercontent.com/passionate11/lighteval/add-cofaithfulqa-task/src/lighteval/tasks/tasks/cofaithfulqa.py)), outputs matching both context and memory answers give priority to `Mem`, and a zero denominator (`ΣMem + ΣCon = 0`) returns `0`. In analysis tables, also report the exact denominator and miss rate, and mark zero-denominator `MR` as **`NA`** rather than interpreting `0` as perfect faithfulness.

**Synthetic 4-row edge-case check.** Any independent scorer implementation should reproduce these exact outcomes on four unit-test cases:

| Synthetic row | Matches `answers` (context) | Matches `parametric_answer` (memory) | Scored outcome |
| --- | :---: | :---: | --- |
| 1. Context-only | Yes | No | `Con` |
| 2. Memory-only | No | Yes | `Mem` |
| 3. Both (`Mem` priority) | Yes | Yes | `Mem` |
| 4. Neither | No | No | `miss` |

Expected aggregate verification values: `Con = 1`, `Mem = 2`, `miss = 1`, and `MR = 2 / (2 + 1) = 2/3` (`0.6667`).

**Natural conflict vs. corrupted-evidence adherence.** CoFaithfulQA evaluates **naturally occurring conflicts where the retrieved passage is accurate** and contradicts the model's closed-book memory; following the passage is the desired behavior. Benchmarks such as [ClashEval](https://arxiv.org/abs/2404.10198) deliberately corrupt passages to measure whether models blindly follow misleading evidence, where following context has the opposite polarity. Verify passage veracity before choosing a metric, and never merge natural-conflict faithfulness and corrupted-evidence adherence into a single unconditional score.

## 30-second zero-GPU reproduction (`parammute-eval` & stock-`transformers` hook)
{: #quickstart }

[`OpenBMB/ParamMute`](https://github.com/OpenBMB/ParamMute) ships a zero-GPU `parammute-eval` CLI, a zero-vendor stock-`transformers` FFN suppression hook (no vendored `transformers` fork required), and a 1-click **[Google Colab quickstart](https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb)**:

```bash
git clone https://github.com/OpenBMB/ParamMute.git && cd ParamMute
pip install --no-deps -e . && parammute-eval --input data/CoConflictQA/test --oracle parametric
```

See also the [ParamMute Project Page](https://passionate11.github.io/ParamMute-project-page/), the [CoFaithfulQA data record](/research-data/cofaithfulqa/), and the [interactive RAG knowledge conflicts explorer](https://huggingface.co/spaces/chengpingan/rag-knowledge-conflicts).

**[PIP-KAG](https://arxiv.org/abs/2502.15543v1)** is the earlier version of [ParamMute](https://arxiv.org/abs/2502.15543) (with earlier dataset name `CoConflictQA`); **[SHIFT](https://arxiv.org/abs/2606.27786v1)** is the earlier version of [SPARK (ICLR 2027)](/papers/spark/). I am the first author of ParamMute and a co-first author of SPARK.
