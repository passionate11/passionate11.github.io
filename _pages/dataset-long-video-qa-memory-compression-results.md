---
layout: research-dataset
permalink: /research-data/long-video-qa-memory-compression-results/
title: MemoryCard long-video QA benchmark results, ablations, and runtime tables
description: MIT-licensed verified result tables (Table 1 main accuracy, Table 2 & 7 ablations, Tables 5–6 offline/online runtime, Table 12 resolution allocation, Table 13 temporal ordering) and synthetic Memory Card schema fixture from MemoryCard (EMNLP 2026 Main, Zenodo DOI 10.5281/zenodo.25411830).
dataset_key: long_video_qa_memory_compression_results
paper_title: 'MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering'
paper_resource: https://aclanthology.org/2026.emnlp-main.553.bib
paper_resource_label: Official BibTeX
source_label: Hugging Face Results Dataset
lang: en
locale: en_US
lang_key: en
nav_locale: en
reading_page: true
author_profile: false
---

## What is included (and what is intentionally excluded)

This archive compiles the verified experimental tables from **MemoryCard** (EMNLP 2026 Main, DOI [`10.18653/2026.emnlp-main.553`](https://doi.org/10.18653/2026.emnlp-main.553)) covering frozen `Qwen2-VL-7B`, `Qwen3-VL-8B`, and `MiniCPM-V-4.5` backbones on Video-MME, MLVU, and LongVideoBench, along with the controlled rendering ablations (Table 7), offline vs. online latency breakdown (Tables 5–6: `263.1 s` one-time offline construction vs. `8.75 s` online QA per question, ~9-question break-even against `39.7 s` Direct Video), 3-tier resolution allocation (`4H+8M+32L`, 2,852 visual tokens = `+3.3%` vs. 8 high-res frames), chronological ordering ablations (Table 13), and a synthetic Memory Card JSON schema fixture.

To respect upstream benchmark licenses (Video-MME non-commercial academic use; MLVU and LongVideoBench `CC-BY-NC-SA-4.0`), no third-party raw videos or original benchmark annotations are redistributed here. For a 30-second zero-GPU local reproduction (`pip install -e . && memorycard-demo`), see the [MemoryCard Paper Note](/papers/memorycard/) and [official repository](https://github.com/NEUIR/MemoryCard).
