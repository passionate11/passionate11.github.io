---
layout: research-dataset
permalink: /research-data/long-document-preference-pairs/
title: LongMab-PO long-document preference pairs and verified benchmark results
description: The LongMab-PO release provides two JSON Lines files of chosen and rejected responses (2,250 Llama 3 pairs and 2,112 Qwen 2 pairs) plus MIT-licensed verified benchmark tables (Tables 1–11) archived at Zenodo DOI 10.5281/zenodo.25411818.
dataset_key: long_document_preference_pairs
paper_title: 'Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization'
paper_resource: https://aclanthology.org/2026.acl-long.161.bib
paper_resource_label: Official BibTeX
source_label: Hugging Face Results Dataset
lang: en
locale: en_US
lang_key: en
nav_locale: en
reading_page: true
author_profile: false
---

## Which files are ready for preference training?

Both preference files contain `id`, `input`, `prompt`, `chosen` and `rejected`. Select the file for the model family you are studying and keep prompt–response pairs together. The authors also distribute a larger `raw_data_42_8k_16k.jsonl` file in the same folder for constructing training examples.

LongMab-PO samples chunks of the long context as multi-armed bandit arms to generate candidate responses and uses reward feedback to guide subsequent sampling. The MIT-licensed repository (`NEUIR/LongMab-PO`) includes a 30-second zero-GPU demo (`pip install -e . && longmab-demo`) alongside full data synthesis and LLaMA-Factory DPO instructions, and verified result tables (Tables 1–11) are permanently archived under Zenodo DOI [`10.5281/zenodo.25411818`](https://doi.org/10.5281/zenodo.25411818). [Project Page](https://passionate11.github.io/LongMab-PO-project-page/) · [Paper Note](/papers/longmab-po/) · [Repository](https://github.com/NEUIR/LongMab-PO)
