---
permalink: /research-data/
title: "Research data and benchmark results"
description: "Download training examples, evaluation tasks and published result tables for retrieval, long-context learning, tool use, masked diffusion models and constrained translation."
lang: en
locale: en_US
lang_key: en
nav_locale: en
author_profile: false
reading_page: true
---

# Research data and benchmark results

I coauthored the papers listed here. Each record links the relevant paper and downloadable files, and explains what a row represents. [Download the catalog as JSON-LD](/research-data/catalog.jsonld)

| Research question | Files |
| --- | --- |
| How can query expansion improve dense retrieval? | [Generator preference pairs](/research-data/query-expansion-preferences/) · [Retriever training examples](/research-data/dense-retriever-training/) |
| When does an LLM use a retrieved passage that disagrees with its memory? | [CoFaithfulQA evaluation files](/research-data/cofaithfulqa/) · [ParamMute adaptation examples](/research-data/rag-adaptation-training/) |
| Where can I find chosen and rejected answers for long documents? | [LongMab-PO preference pairs](/research-data/long-document-preference-pairs/) |
| Which trajectories teach an agent to try a tool and use its feedback? | [ToolMaster supervised trajectories](/research-data/tool-trialing-trajectories/) |
| How do I compare a local agent with one that calls the cloud? | [EC²-Bench tasks and privacy annotation coverage](/research-data/edge-cloud-agent-tasks/) |
| Which unmasking strategies work on the same backbone? | [UNCODE decoder scores on seven benchmarks](/research-data/masked-diffusion-decoder-scores/) |
| How much translation quality is retained when required terms are enforced? | [BLEU and constraint completion on IATE and Wiktionary](/research-data/lexically-constrained-translation-scores/) |

## Permanent archives, mirrors, and starter notebooks

The four first-author datasets and verified result tables are also archived on Zenodo (DataCite DOIs, MIT license) and mirrored on ModelScope and Kaggle with executable starter notebooks:

| Study | Permanent Zenodo DOI | ModelScope mirrors | Kaggle (MIT) |
| --- | --- | --- | --- |
| **ParamMute / CoFaithfulQA** ([Record](/research-data/cofaithfulqa/)) | [10.5281/zenodo.25407395](https://doi.org/10.5281/zenodo.25407395) | [CoFaithfulQA](https://modelscope.cn/datasets/pingan1112321/CoFaithfulQA) · [Results CSVs](https://modelscope.cn/datasets/pingan1112321/rag-knowledge-conflict-faithfulness-results) | [Dataset](https://www.kaggle.com/datasets/burkina/cofaithfulqa-natural-rag-conflicts) · [Starter Notebook](https://www.kaggle.com/code/burkina/starter-cofaithfulqa-scoring-macro-mr-check) |
| **EC²-Bench** ([Record](/research-data/edge-cloud-agent-tasks/)) | [10.5281/zenodo.25407564](https://doi.org/10.5281/zenodo.25407564) | [EC2-Bench](https://modelscope.cn/datasets/pingan1112321/EC2-Bench) · [Results CSVs](https://modelscope.cn/datasets/pingan1112321/edge-cloud-llm-agent-routing-results) | [Dataset](https://www.kaggle.com/datasets/burkina/ec2-bench-edge-cloud-agents) · [Starter Notebook](https://www.kaggle.com/code/burkina/starter-ec2bench-pareto-constrained-policy) |
| **UNCODE** ([Record](/research-data/masked-diffusion-decoder-scores/)) | [10.5281/zenodo.25407571](https://doi.org/10.5281/zenodo.25407571) | [Results CSV](https://modelscope.cn/datasets/pingan1112321/masked-diffusion-decoder-results) | — |
| **Translate-and-Revise (TAR)** ([Record](/research-data/lexically-constrained-translation-scores/)) | [10.5281/zenodo.25407581](https://doi.org/10.5281/zenodo.25407581) | — | — |
