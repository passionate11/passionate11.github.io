---
permalink: /research-questions/
title: "Choosing papers for LLM experiments"
description: "A researcher’s guide to diagnosing retrieval and grounding failures, evaluating tool use, building long-document training data, compressing long-video memory, routing agents, checking translation terminology, and comparing diffusion decoders."
schema_type: "Article"
microdata_type: "Article"
og_type: "article"
lang: "en"
locale: "en_US"
lang_key: "en"
nav_locale: "en"
translation_slug: "research-questions/"
author_profile: false
reading_page: true
---

# Choosing papers for LLM experiments

*Pengcheng Huang · [中文版](/zh/research-questions/)*

When a system gives a bad answer, the experiment you need depends on where it failed. These notes pair common symptoms with a comparison you can run and papers that support different claims. I coauthored ExpandR, ParamMute, SPARK, LongMab-PO, MemoryCard, ToolMaster, EC²-Bench, Translate-and-Revise and UNCODE.

[Browse the training data, evaluation tasks and benchmark scores for these nine papers](/research-data/).

## Search misses the document that contains the answer
{: #search }

Suppose a user types “refund deadline” and the relevant passage says “returns are accepted within thirty days.” Inspect the retrieved passages before judging the generator. Compare the original query with an expanded one against the same corpus, relevance labels and top-*k* cutoff. An expansion that adds the wrong product name can make a short query worse.

Query2doc is a baseline for adding a generated pseudo-document with a fixed retriever. ExpandR addresses a different experimental choice: when the dense retriever can also be trained, use ranking feedback to teach the generator which expansions help. The paper's ablations separate the effects of training the retriever and the expansion model. [Query2doc](https://aclanthology.org/2023.emnlp-main.585/) · [ExpandR, §5.2](https://arxiv.org/html/2502.17057#S5.SS2)

When first-pass documents are available, CSQE uses them to steer expansion. Compare this setting with generating an expansion from the query alone. [Corpus-Steered Query Expansion](https://aclanthology.org/2024.eacl-short.34/)

For a comparison across newer backbones, DEPT evaluates ExpandR on Qwen3 and LLaMA-3.2 and explains how the generator receives retrieval feedback. [ExpandR Project Page](https://passionate11.github.io/ExpandR-project-page/) · [Training objectives and experimental setup](/papers/expandr/#retrieval-feedback)

Explore the released [query expansion preference pairs](/research-data/query-expansion-preferences/) and [contrastive retriever examples](/research-data/dense-retriever-training/).

[Download 5 references (BibTeX)](/assets/bibliographies/query-expansion.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/query-expansion-and-faithfulness-in-rag-6b01281f23ae3179f1563119)

## The evidence is in the prompt, but the RAG answer is wrong
{: #grounding }

Keep three items for each error: the answer without retrieval, the passage actually passed to the model, and the answer with retrieval. A museum changing its closing time gives two different tests. Does the model abandon the old time when shown an accurate update? Would it also abandon the correct time for a passage containing a typo? Combining those outcomes into one “follows context” score rewards some mistakes.

CoFaithfulQA, introduced in ParamMute, identifies conflicts where an original, accurate passage disagrees with a model's stable closed-book answer. ClashEval deliberately alters information in a passage. ParamMute studies suppressing knowledge-critical feed-forward networks, while SPARK (ICLR 2027) learns a lightweight (<0.01% params) participation policy to modulate layer-wise FFN contributions while keeping the backbone frozen. Cite the benchmark that matches the direction of your conflict. [ParamMute and CoFaithfulQA](https://arxiv.org/html/2502.15543v4#S4) · [SPARK (ICLR 2027)](/papers/spark/) · [ClashEval](https://proceedings.neurips.cc/paper_files/paper/2024/hash/3aa291abc426d7a29fb08418c1244177-Abstract-Datasets_and_Benchmarks_Track.html)

The [CoFaithfulQA data record](/research-data/cofaithfulqa/) links each source file and explains how to check conflicts for a different model. For training, see the [ParamMute examples](/research-data/rag-adaptation-training/) and [SPARK participation policy data](/research-data/rag-participation-policy/).

[Download 4 references (BibTeX)](/assets/bibliographies/rag-knowledge-conflicts.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/query-expansion-and-faithfulness-in-rag-6b01281f23ae3179f1563119)

## A model accepts a long document but overlooks the decisive paragraph
{: #long-documents }

Move an answer-bearing passage between the beginning, middle and end while keeping the question fixed. If accuracy changes with position, report that dependence. A separate training question is how to obtain two plausible answers of different quality when every rollout can see a long input.

LongReward supplies AI feedback on candidate answers. LongMab-PO changes how candidates are obtained: it samples document chunks, updates their sampling scores from rollout rewards, and uses the resulting answers to construct preference pairs. Compare these choices at the same candidate budget if the claim concerns preference-data quality. [LongReward](https://aclanthology.org/2025.acl-long.187/) · [LongMab-PO, method and ablations](https://aclanthology.org/2026.acl-long.161/)

LongAlign is a supervised long-instruction baseline. LongPO builds preferences from short- and long-context responses to a task. These give two further comparisons when asking where the training signal comes from. [LongAlign](https://aclanthology.org/2024.findings-emnlp.74/) · [LongPO](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1332893b662f655660c9abdf793230cf-Abstract-Conference.html)

Compare the released [Llama and Qwen long-document preference pairs and verified results](/research-data/long-document-preference-pairs/), or inspect the [LongMab-PO Project Page](https://passionate11.github.io/LongMab-PO-project-page/) and [MuSiQue UCB ablation note](/papers/longmab-po/#ucb-ablation).

[Download 5 references (BibTeX)](/assets/bibliographies/long-context-training.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/long-context-evaluation-and-preference-training-6b012827d9f89cf858898e78)

## Sparse frame sampling misses spoken and temporal clues in long videos
{: #long-video-qa }

When a frozen vision-language model fails on an hour-long video, check whether the decisive clue was visual, spoken, or spread across distant events. Comparing methods fairly requires holding the frozen answering backbone and visual-token budget comparable, checking whether chronological order is preserved after retrieval, and separating one-time offline video indexing from online per-question latency.

MemoryCard builds a question-agnostic pool of event-level multimodal Memory Cards once per video (burning topic gists, temporal spans, and strictly midpoint-aligned ASR transcripts into `120 px` keyframe headers) and retrieves 44 multi-resolution cards (`4H+8M+32L`, `+3.3%` visual tokens vs. 8 high-res frames) in temporal order. Compare full rendered MemoryCard against uniform 8-frame sampling, raw-frame retrieval, raw-frame retrieval + raw ASR text, and retrieval-rank ordering on Video-MME, MLVU, and LongVideoBench. [MemoryCard Project Page](https://neuir.github.io/MemoryCard/) · [MemoryCard Paper Note & Latency Break-Even](/papers/memorycard/) · [EMNLP 2026 Proceedings](https://aclanthology.org/2026.emnlp-main.553/)

Inspect the verified [MemoryCard benchmark results, ablations, and runtime tables](/research-data/long-video-qa-memory-compression-results/) or try the [Interactive Video Memory Explorer (HF Space)](https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression).

[Download 4 references (BibTeX)](/assets/bibliographies/long-video-qa.bib)

## An agent can call familiar tools but fails on a new API
{: #tool-use }

A well-formed call can still use the wrong argument or do the wrong thing. To test transfer, hold out tools, examine their similarity to the training tools, and score whether the task actually succeeds. A useful comparison fixes the number of calls and varies whether the agent can spend one probing an unfamiliar tool.

ToolLLM trains on instruction and API-solution data. ToolMaster studies learning to trial tools and correct errors from execution feedback before completing the task. ToolHop provides multi-hop tasks for testing tool use; ToolMaster reports familiar and unfamiliar subsets in its evaluation. [ToolLLM](https://arxiv.org/abs/2307.16789) · [ToolMaster, Table 2](https://arxiv.org/html/2601.12762#S5.T2) · [ToolHop](https://aclanthology.org/2025.acl-long.150/)

ToolAlpaca generates instruction data using simulated tool interactions. When comparing training data, record which calls were simulated and which produced feedback from the execution environment. [ToolAlpaca](https://arxiv.org/abs/2306.05301)

The [ToolMaster SFT file](/research-data/tool-trialing-trajectories/) contains 1,444 query records with tool descriptions and interactions.

[Download 4 references (BibTeX)](/assets/bibliographies/llm-tool-use.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/tool-use-and-model-routing-for-llm-agents-6b0128231ddb96b53fe17b17)

## A local assistant is cheap to run, but occasionally needs a cloud model
{: #edge-cloud }

A request router chooses a model for an incoming prompt. An agent filling out a spreadsheet has a second decision: it could ask the cloud for help at one step and finish the rest locally. Compare full trajectories at matched task difficulty. Record completion, cloud cost, and which annotated sensitive items became visible to the cloud; the number of calls alone misses what each call disclosed.

RouteLLM is a reference for the prompt-level quality–cost trade-off. EC²-Bench (ICLR 2027) compares routing, delegation and advisory strategies on 128 executable tasks, including 100 with privacy annotations. Its exposure metric describes information in the cloud model's context; device latency requires its own measurement. [RouteLLM](https://arxiv.org/abs/2406.18665) · [EC²-Bench, evaluation](https://arxiv.org/html/2610.17816v2)

The [EC²-Bench task index](/research-data/edge-cloud-agent-tasks/) distinguishes the 128 task descriptions from the executable workspaces and privacy annotations, and the [one-page reproducible evaluation protocol](/ec2-bench-protocol/) documents the Table 2 baselines, constrained selection rules, 100/128 privacy denominator, Pass³ > 0.7 threshold, and 3-tier verification levels.

[Download 3 references (BibTeX)](/assets/bibliographies/llm-routing.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/tool-use-and-model-routing-for-llm-agents-6b0128231ddb96b53fe17b17)

## A translation reads well but misses a required glossary term
{: #translation }

First check whether the required source–target pair reached the model. Then inspect the draft for an acceptable inflected form. If the source says “Save the draft” and the glossary requires *brouillon*, “Enregistrez le document” is fluent but loses the distinction. A reviewer can flag just that pair, request a revision of the sentence, and check it in context.

For a comparison of constrained decoding and terminology prompting, see the WMT terminology study. Translate-and-Revise evaluates giving the model feedback on unmet constraints after its first translation. Report term compliance alongside translation quality; each can change while the other stays similar. [WMT terminology study](https://aclanthology.org/2023.wmt-1.80/) · [Translate-and-Revise, experiments](https://arxiv.org/html/2407.13164)

Compare [BLEU and constraint completion for eight settings](/research-data/lexically-constrained-translation-scores/) on the same two English–German test sets.

[Download 4 references (BibTeX)](/assets/bibliographies/terminology-constrained-translation.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/terminology-constrained-machine-translation-6b0128299b5e79f5fafdb234)

## Two diffusion decoders give different reasoning results on the same model
{: #diffusion }

Hold the checkpoint, generation length and forward-pass budget fixed. Record which positions each decoder unmasks first as well as whether the final answer is correct. This separates a difference in token order from a difference in compute.

LLaDA provides a masked diffusion language model and sampling baseline. UNCODE studies how confidence-based selection favors certain positions and easy tokens, then tests training-free corrections to those choices. Its analysis of token-selection trajectories is relevant when the question is why two decoding policies diverge. [LLaDA](https://arxiv.org/abs/2502.09992) · [UNCODE, decoding-bias analysis](https://arxiv.org/html/2508.13021v4#S3)

Download the [seven-benchmark decoder comparison](/research-data/masked-diffusion-decoder-scores/) to compare samplers within a backbone.

[Download 3 references (BibTeX)](/assets/bibliographies/diffusion-language-model-decoding.bib) · [Annotated reading list](https://huggingface.co/collections/chengpingan/decoding-strategies-for-diffusion-language-models-6b01282deef963f2d0bb3c58)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://passionate11.github.io/research-questions/",
  "inLanguage": "en",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What should I compare when search misses the document that contains the answer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Inspect the retrieved passages before judging the generator, and compare the original query with an expanded query against the same corpus, relevance labels, and top-k cutoff. Use Query2doc as a baseline for adding a generated pseudo-document with a fixed retriever, CSQE when first-pass documents are available to steer expansion, and ExpandR when both the dense retriever and the query expansion generator can be trained with ranking feedback (with ablations in ExpandR §5.2 and cross-backbone comparisons on Qwen3 and LLaMA-3.2 in DEPT)."
      }
    },
    {
      "@type": "Question",
      "name": "How should I diagnose RAG failures when the evidence is in the prompt but the answer is wrong?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Record three items per error: the closed-book answer without retrieval, the exact passage supplied to the model, and the answer with retrieval. Separate tests where an accurate passage updates outdated memory from tests where a passage contains an error. CoFaithfulQA (introduced in ParamMute, across six QA sources) targets naturally occurring conflicts where an accurate passage disagrees with a model's stable closed-book answer, whereas ClashEval deliberately alters passages; ParamMute evaluates suppressing knowledge-critical feed-forward networks, and SPARK (ICLR 2027) learns a lightweight (<0.01% params) participation policy modulating layer-wise FFN contributions with a frozen backbone."
      }
    },
    {
      "@type": "Question",
      "name": "How should I evaluate and construct training data when a model accepts a long document but overlooks the decisive paragraph?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keep the question fixed while moving the answer-bearing passage across the beginning, middle, and end of the document to measure position dependence. For preference training at matched candidate budgets, compare LongReward (AI feedback on candidate answers) with LongMab-PO (sampling document chunks as bandit arms, updating chunk scores from rollout rewards, and constructing preference pairs), alongside LongAlign for supervised long-instruction tuning and LongPO for short- versus long-context preference pairs."
      }
    },
    {
      "@type": "Question",
      "name": "How should I test and train an LLM agent that calls familiar tools well but fails on a new API?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hold out unseen tools, check their similarity to training tools, score end-to-end task success, and compare fixed call budgets with and without probing an unfamiliar tool. Contrast instruction and API-solution training (ToolLLM) and simulated tool interactions (ToolAlpaca) against ToolMaster, which learns to trial tools and self-correct from environment execution feedback (1,444 SFT query records, evaluated separately on familiar and unfamiliar subsets in Table 2, alongside multi-hop evaluation on ToolHop)."
      }
    },
    {
      "@type": "Question",
      "name": "How should I evaluate a local assistant that occasionally needs a cloud model?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Compare full agent trajectories at matched task difficulty and report task completion, cloud cost, and which annotated sensitive items enter the cloud context rather than counting calls alone. RouteLLM provides a reference for prompt-level quality-cost trade-offs, while EC²-Bench (ICLR 2027) compares query routing, per-step routing, edge-controlled delegation, and edge-controlled advisory across 128 executable tasks (100 with privacy annotations), with a reproducible protocol documenting Table 2 baselines, the 100/128 privacy denominator, Pass³ > 0.7 threshold, and 3-tier verification levels."
      }
    },
    {
      "@type": "Question",
      "name": "What should I check when a translation reads well but misses a required glossary term?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Verify that the required source-target glossary pair reached the model and inspect the draft for acceptable inflected forms, then report term compliance alongside translation quality. Compare constrained decoding and terminology prompting (WMT terminology study) with Translate-and-Revise, which feeds unmet constraints back to the LLM for targeted revision; compare BLEU and constraint completion across eight settings on the same two English-German test sets."
      }
    },
    {
      "@type": "Question",
      "name": "How should I compare two masked diffusion decoders that give different reasoning results on the same model?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hold the model checkpoint, generation length, and forward-pass budget fixed, and log both which positions each decoder unmasks first and whether the final answer is correct to separate token-order effects from compute differences. Use LLaDA as a masked diffusion language model and sampling baseline, and consult UNCODE's decoding-bias analysis and training-free corrections across seven reasoning and planning benchmarks."
      }
    },
    {
      "@type": "Question",
      "name": "How should I compare long-video QA methods when sparse frame sampling misses spoken and temporal clues?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hold the frozen answering VLM and visual-token budget comparable, check chronological versus retrieval-rank ordering, and separate one-time offline video indexing from online per-question latency. MemoryCard (EMNLP 2026 Main) self-reads a video and aligned ASR transcript once into event-level Memory Cards with 120 px multimodal headers and retrieves 44 multi-resolution cards (4H+8M+32L, +3.3% visual tokens vs. 8 high-res frames) in chronological order, improving Qwen2-VL-7B, Qwen3-VL-8B, and MiniCPM-V-4.5 across Video-MME, MLVU, and LongVideoBench while cutting online per-question latency from 39.7 s to 8.75 s (~9-question break-even against 263.1 s offline construction)."
      }
    }
  ]
}
</script>
