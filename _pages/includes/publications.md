<span class='anchor' id='publications'></span>

{% if page.publication_view == 'full' %}
# Publications
{% else %}
## Selected Publications
{% endif %}

{% if page.publication_view == 'full' %}
[Find papers by research question](/research-questions/) · [⚡ 30-Second Reproduction Quickstart](#quickstart)

> You can also find my articles on my [Google Scholar profile](https://scholar.google.com/citations?user=VA9mUOsAAAAJ). Note: \* indicates equal contribution; † indicates the corresponding author.
{% else %}
<p class="publication-note">All papers on <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ">Google Scholar</a>. &nbsp; * Equal contribution; † corresponding author.</p>
<p class="publication-note">Guides &amp; data: <a href="#quickstart">30s Quickstart</a> · <a href="/research-questions/">Research Questions</a> · <a href="/research-data/">Research Data</a> · <a href="/ec2-bench-protocol/">EC²-Bench Protocol</a> · <a href="/unmasking-order/">Unmasking Order</a> · <a href="/rag-knowledge-conflicts/">RAG Conflicts</a> · <a href="/papers/spark/">SPARK</a> · <a href="https://passionate11.github.io/ExpandR-project-page/">ExpandR Page</a> · <a href="/papers/expandr/">ExpandR Note</a> · <a href="https://passionate11.github.io/LongMab-PO-project-page/">LongMab-PO Page</a> · <a href="/papers/longmab-po/">LongMab-PO Note</a> · <a href="https://neuir.github.io/MemoryCard/">MemoryCard Page</a> · <a href="/papers/memorycard/">MemoryCard Note</a> · <a href="/papers/toolmaster/">ToolMaster</a> · <a href="/Translate-and-Revise-project-page/">TAR</a> · <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a></p>
{% endif %}

<!-- ec2bench -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/ec2bench_arxiv26.png' alt="EC²-Bench (EC2-Bench): Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ICLR 2027</div>

## Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution

{% if page.publication_view == 'full' %}
`Pengcheng Huang`, Zhenghao Liu†, Shixin Ren, Shi Yu, Sijia Yao, Yukun Yan†, Chaojun Xiao†, Maosong Sun
{% else %}
`Pengcheng Huang`, Zhenghao Liu†, Shixin Ren, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://arxiv.org/abs/2610.17816">arXiv</a><a href="https://github.com/OpenBMB/EC2-Bench">Code</a><a href="https://passionate11.github.io/ec2-bench-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://huggingface.co/datasets/chengpingan/EC2-Bench">Dataset</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/ec2-bench-protocol/">Evaluation Protocol</a><a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">Lab Announcement</a><a href="https://huggingface.co/spaces/chengpingan/edge-cloud-agent-routing">Edge-Cloud Routing Explorer</a><a href="https://arxiv.org/html/2610.17816">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2610.17816">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">A systematic study of when and how edge agents should collaborate with the cloud. Ships an OpenClaw-free pure-stdlib <code>simple_agent/</code> backend (<code>ec2-simple-agent --mock</code>) and slim <code>Dockerfile.simple</code>.</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work introduces EC²-Bench (EC2-Bench), a benchmark for edge–cloud collaboration in long-horizon LLM agents with 128 executable digital-workspace tasks (100 privacy-annotated), jointly measuring task performance, resource usage and privacy exposure. It shows that collaboration balances the three, that stronger edge models close the performance gap but not the privacy gap, and that the preferred collaboration mode shifts from external routing toward edge-controlled cloud advisory as edge capability grows.

</details>
{% endif %}

</div>
</div>

<!-- Uncode_acl -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/uncode_acl26.png' alt="Empirical Analysis of Decoding Biases in Masked Diffusion Models" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">{% if page.publication_view == 'full' %}ACL 2026 Oral{% else %}ACL 2026 <span class="paper-oral">Oral</span>{% endif %}</div>

## Empirical Analysis of Decoding Biases in Masked Diffusion Models

{% if page.publication_view == 'full' %}
`Pengcheng Huang`, Tianming Liu, Zhenghao Liu†, Yukun Yan, Shuo Wang, Tong Xiao, Zulong Chen, Maosong Sun
{% else %}
`Pengcheng Huang`, Tianming Liu, Zhenghao Liu†, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://aclanthology.org/2026.acl-long.311/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2508.13021">arXiv</a><a href="https://github.com/NEUIR/Uncode">Code</a><a href="https://passionate11.github.io/Uncode-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/unmasking-order/">Unmasking Order Guide</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/unmasking-order-in-diffusion-language-models">Decoding Order Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13021">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.acl-long.311.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Training-free decoding calibration for masked diffusion language models. 30-second CPU demo via <code>pip install -e . &amp;&amp; uncode-demo</code>.</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work reveals two systematic decoding biases in Masked Diffusion Models — rigid boundary bias and trivial token bias — and proposes Uncode (a.k.a. PC-Sampler, the name of its arXiv v1), a lightweight calibration framework that reshapes unmasking priorities via positional and semantic priors, outperforming existing decoding strategies by over 7% on average and achieving performance comparable to autoregressive models.

</details>
{% endif %}

</div>
</div>

<!-- PamramMute_nips -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/parammute_nips25.png' alt="ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">NeurIPS 2025</div>

## ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation

{% if page.publication_view == 'full' %}
`Pengcheng Huang`, Zhenghao Liu†, Yukun Yan, Haiyan Zhao, Xiaoyuan Yi, Hao Chen, Zhiyuan Liu, Maosong Sun, Tong Xiao, Ge Yu, Chenyan Xiong
{% else %}
`Pengcheng Huang`, Zhenghao Liu†, Yukun Yan, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://doi.org/10.52202/085713-3356">{% if page.publication_view == 'full' %}NeurIPS{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2502.15543">arXiv</a><a href="https://github.com/OpenBMB/ParamMute">Code</a><a href="https://passionate11.github.io/ParamMute-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/rag-knowledge-conflicts/">Knowledge Conflict Guide</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/rag-knowledge-conflicts">RAG Conflict Examples</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.15543">Full text (arXiv HTML)</a><a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Bibtex-Conference.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Suppressing knowledge-critical FFNs for more faithful retrieval-augmented generation. Zero-GPU <code>parammute-eval</code> + zero-vendor stock-<code>transformers</code> FFN hook.</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work presents ParamMute (a.k.a. PIP-KAG, the title of its early arXiv versions), a novel framework for enhancing the faithfulness of Retrieval-Augmented Generation. By identifying and suppressing unfaithfulness-associated feed-forward networks (FFNs), and incorporating a knowledge preference adaptation module, ParamMute effectively steers language models to better leverage retrieved evidence, paving the way for more reliable and trustworthy RAG systems.

</details>
{% endif %}

</div>
</div>

<!-- spark_iclr27 -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/spark_arxiv26.png' alt="SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ICLR 2027</div>

## SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation

{% if page.publication_view == 'full' %}
Ruochang Li\*, `Pengcheng Huang*`, Zhenghao Liu†, Yukun Yan, Huiyuan Xie, Yu Gu, Ge Yu, Maosong Sun
{% else %}
Ruochang Li\*, `Pengcheng Huang*`, Zhenghao Liu†, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://arxiv.org/abs/2606.27786">arXiv</a><a href="https://github.com/OpenBMB/SPARK">Code</a><a href="/papers/spark/">{% if page.publication_view == 'full' %}Paper Note{% else %}Note{% endif %}</a>{% if page.publication_view == 'full' %}<a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">Lab Announcement</a><a href="/rag-knowledge-conflicts/">Knowledge Conflict Guide</a><a href="/research-data/rag-participation-policy/">Training Data</a><a href="https://arxiv.org/html/2606.27786">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2606.27786v3">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Lightweight latent participation policy (&lt;0.01% trainable parameters, frozen backbone) that modulates layer-wise FFN contributions for faithful RAG (+3.49% MRQA average over strongest baseline, MMLU preserved).</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work presents SPARK (a.k.a. SHIFT, the title of its arXiv v1), which formulates parametric knowledge control in RAG as learning a latent participation policy: a lightweight policy (&lt;0.01% extra trainable parameters) trained with a faithfulness-oriented reward dynamically modulates FFN-mediated parametric knowledge while keeping the backbone LLM completely frozen, outperforming baselines across six MRQA datasets (+3.49% average over the strongest baseline) and out-of-domain ConfiQA while preserving MMLU general capabilities.

</details>
{% endif %}

</div>
</div>

<!-- Expandr_EMNLP_oral -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/expandr_emnlp25.png' alt="ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">{% if page.publication_view == 'full' %}EMNLP 2025 Oral{% else %}EMNLP 2025 <span class="paper-oral">Oral</span>{% endif %}</div>

## ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance

{% if page.publication_view == 'full' %}
Sijia Yao*, `Pengcheng Huang*`, Zhenghao Liu†, Yu Gu, Yukun Yan, Shi Yu, Ge Yu
{% else %}
Sijia Yao*, `Pengcheng Huang*`, Zhenghao Liu†, et&nbsp;al.
{% endif %}


<p class="paper-links"><a href="https://aclanthology.org/2025.emnlp-main.963/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2502.17057">arXiv</a><a href="https://github.com/NEUIR/ExpandR">Code</a><a href="https://passionate11.github.io/ExpandR-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/expandr/">14-BEIR Verification</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/query-expansion-for-dense-retrieval">Query Expansion Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.17057">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2025.emnlp-main.963.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Jointly learning query expansion and dense retrieval with LLM guidance. MIT-licensed with 30-second CPU FAISS demo and 14-BEIR Quora audit.</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work introduces ExpandR, a unified framework that jointly trains a large language model (LLM) and a dense retriever by having the LLM generate rich query expansions and optimizing both expansion generation (via Direct Preference Optimization with combined rewards for retrieval utility and consistency) and retriever ranking performance at the same time, resulting in >5% boost over strong baselines on retrieval benchmarks.

</details>
{% endif %}

</div>
</div>

<!-- longmab_acl26 -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/acl26_longmab.png' alt="Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">{% if page.publication_view == 'full' %}ACL 2026 Oral{% else %}ACL 2026 <span class="paper-oral">Oral</span>{% endif %}</div>

## Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization

{% if page.publication_view == 'full' %}
Shaohua Duan\*, `Pengcheng Huang*`, Xinze Li\*, Zhenghao Liu†, Xiaoyuan Yi, Yukun Yan, Shuo Wang, Yu Gu, Ge Yu, Maosong Sun
{% else %}
Shaohua Duan\*, `Pengcheng Huang*`, Xinze Li\*, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://aclanthology.org/2026.acl-long.161/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2508.13993v2">arXiv v2</a><a href="https://github.com/NEUIR/LongMab-PO">Code</a><a href="https://passionate11.github.io/LongMab-PO-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/longmab-po/">UCB Ablation Note</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/long-context-preference-optimization">Chunk Sampling Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13993">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.acl-long.161.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Bandit-guided preference data sampling for long-context language models. MIT-licensed with 30-second CPU UCB rollout demo (<code>pip install -e . &amp;&amp; longmab-demo</code>).</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work proposes LongMab, a framework that treats divided context chunks as arms of a Multi‑Armed Bandit and leverages a UCB‑guided rollout strategy to progressively identify the most informative chunk combinations for sampling high‑quality, diverse responses, which are then used to construct effective preference pairs for DPO training, achieving over 4% average improvement on long‑context reasoning benchmarks across both Llama and Qwen.

</details>
{% endif %}

</div>
</div>

<!-- memorycard_emnlp26 -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/memorycard_arxiv26.png' alt="MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">EMNLP 2026 Main</div>

## MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering

{% if page.publication_view == 'full' %}
Qing Yang, `Pengcheng Huang`, Xinze Li, Zhenghao Liu†, Yukun Yan, Yu Gu, Ge Yu, Gang Li, Maosong Sun
{% else %}
Qing Yang, `Pengcheng Huang`, Xinze Li, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://aclanthology.org/2026.emnlp-main.553/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2606.05917">arXiv</a><a href="https://github.com/NEUIR/MemoryCard">Code</a><a href="https://neuir.github.io/MemoryCard/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/memorycard/">Paper Note</a><a href="https://aclanthology.org/2026.emnlp-main.553.mp4">Video</a><a href="https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression">Video Memory Explorer</a><a href="https://arxiv.org/html/2606.05917">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.emnlp-main.553.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Training-free, question-agnostic video-memory compression (+3.3% visual tokens for 5.5× event coverage; 4.5× faster online QA). MIT-licensed with 30-second CPU demo (<code>pip install -e . &amp;&amp; memorycard-demo</code>).</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work proposes MemoryCard, a training-free, question-agnostic video-memory framework that self-reads a long video and its aligned speech transcript once, organizes it into event-level multimodal Memory Cards (burning semantic topic, temporal span, and midpoint-aligned ASR captions onto keyframe headers), and retrieves 44 multi-resolution cards (4H+8M+32L, +3.3% visual tokens vs. 8 high-res frames) in chronological order, improving frozen VLMs across Video-MME (up to 67.2), MLVU (up to 69.4, +21.8% relative), and LongVideoBench (up to 62.0) with 4.5× faster online QA (8.75s vs. 39.7s).

</details>
{% endif %}

</div>
</div>

<!-- sac iclr -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/sac_iclr26.png' alt="Autoencoding-free context compression for llms via contextual semantic anchors" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ICLR 2026</div>
## Autoencoding-free context compression for llms via contextual semantic anchors

{% if page.publication_view == 'full' %}
Xin Liu\*, Runsong Zhao\*, `Pengcheng Huang`, Xinyu Liu, Junyi Xiao, Chunyang Xiao, Tong Xiao†, Shengxiang Gao, Zhengtao Yu, Jingbo Zhu
{% else %}
Xin Liu\*, Runsong Zhao\*, `Pengcheng Huang`, et&nbsp;al.
{% endif %}

<p class="paper-links"><a href="https://arxiv.org/abs/2510.08907">arXiv</a></p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Efficient context compression with contextual semantic anchors.</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This paper introduces Semantic-Anchor Compression (SAC), a novel method that achieves efficient context compression for LLMs by directly selecting and aggregating information into contextual "anchor tokens," bypassing the limitations of traditional autoencoding-based training.

</details>
{% endif %}

</div>
</div>

{% if page.publication_view == 'full' %}

<!-- Tool master -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/toolmaster_acl26.png' alt="Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ArXiv</div>
## Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction

Xingjie Gao*, `Pengcheng Huang*`, Zhenghao Liu†, Yukun Yan, Shuo Wang, Zulong Chen, Chen Qian, Ge Yu, Yu Gu

<p class="paper-links"><a href="https://arxiv.org/abs/2601.12762">arXiv</a><a href="https://github.com/NEUIR/ToolMaster">Code</a>{% if page.publication_view == 'full' %}<a href="/papers/toolmaster/">Project Page</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/llm-tool-use-generalization">Tool Use Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2601.12762">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2601.12762">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This paper proposes ToolMaster, a framework that enables LLMs to master complex tool usage by shifting from passive imitation of expert trajectories to an active trial-and-execution paradigm, where models learn to explore and self-correct through direct environment interaction.

</details>
{% endif %}

</div>
</div>

<!-- Forgetting_curve_EMNLP -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/forget_emnlp24.png' alt="Forgetting curve: A reliable method for evaluating memorization capability for long-context models" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">EMNLP 2024</div>

## Forgetting curve: A reliable method for evaluating memorization capability for long-context models

Xinyu Liu, Runsong Zhao, `Pengcheng Huang`, Chunyang Xiao, Bei Li, Jingang Wang, Tong Xiao†, Jingbo Zhu

<p class="paper-links"><a href="https://arxiv.org/abs/2410.04727">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work discovered that existing methods for measuring memorization in long‑context models (e.g. via perplexity or “needle in a haystack” tasks) are unreliable—being overly sensitive to prompts, corpora, or downstream tasks—and proposes the Forgetting Curve, a prompt‑free, robust metric based on comparing copy accuracy vs. LM accuracy over prefixes to more faithfully capture a model’s memory over long contexts, revealing that many claimed context extension techniques may not truly improve memorization for very long inputs.

</details>
{% endif %}

</div>
</div>

<!-- positionid_EMNLP -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/position_id_emnlp25.png' alt="Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">EMNLP 2025</div>

## Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models

Runsong Zhao, Xin Liu, Xinyu Liu, `Pengcheng Huang`, Chunyang Xiao, Tong Xiao†, Jingbo Zhu

<p class="paper-links"><a href="https://arxiv.org/abs/2409.14364">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work identifies that existing LLM context‑compression methods like ICAE suffer from suboptimal position identifier layouts for compressed tokens and that the auto‑encoding loss alone insufficiently promotes memorization; it then proposes spreading position identifiers uniformly across input and introducing a “compression loss” focused purely on memorization, enabling much higher compression ratios (up to ~15× vs 4×) while retaining reconstruction and downstream performance.

</details>
{% endif %}

</div>
</div>

<!-- rag_survey -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/survey.png' alt="Knowledge Intensive Agents" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">AI Open 2025</div>

## Knowledge Intensive Agents

Zhenghao Liu†, `Pengcheng Huang`, Zhipeng Xu, Xinze Li, Shuliang Liu, Chunyi Peng, Haidong Xin, Yukun Yan, Shuo Wang, Xu Han, Zhiyuan Liu, Maosong Sun, Yu Gu, Ge Yu

<p class="paper-links"><a href="https://papers.ssrn.com/sol3/Delivery.cfm/81afde5f-fbd1-4635-b582-7ac104b3322a-MECA.pdf?abstractid=5459034&amp;mirid=1">**📄PDF**</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work provides a comprehensive overview of Retrieval-Augmented Generation from an agentic perspective, categorizing knowledge-intensive agents into acquisition and utilization roles, and highlighting future directions for joint optimization in multi-agent RAG systems.

</details>
{% endif %}

</div>
</div>

<!-- ClueAnchor_EMNLP -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/clueanchor_emnlp25.png' alt="ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">EMNLP 2025</div>

## ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation

Hao Chen, Yukun Yan, Sen Mei, Wanxiang Che, Zhenghao Liu, Qi Shi, Xinze Li, Yuchun Fan, `Pengcheng Huang`, Qiushi Xiong, Zhiyuan Liu, Maosong Sun

<p class="paper-links"><a href="https://arxiv.org/abs/2505.24388">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work discovered that RAG systems often under‐utilize retrieved documents because critical evidence (“clues”) is implicit, dispersed, or obscured by noise, and ClueAnchor addresses this by first extracting key clues from the retrieved content, generating multiple reasoning paths under different knowledge configurations (internal, external, and clue‑anchored), and then using reward‑based preference optimization to select the most effective path — yielding much better reasoning completeness and robustness.

</details>
{% endif %}

</div>
</div>

<!-- attn floating mdm -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/attn_floating_acl26.png' alt="Revealing the Attention Floating Mechanism in Masked Diffusion Models" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ACL 2026 Findings</div>
## Revealing the Attention Floating Mechanism in Masked Diffusion Models

Xin Dai, `Pengcheng Huang`, Zhenghao Liu†, Shuo Wang, Yukun Yan, Chaojun Xiao, Yu Gu, Ge Yu, Maosong Sun

<p class="paper-links"><a href="https://aclanthology.org/2026.findings-acl.404/">ACL Anthology</a><a href="https://arxiv.org/abs/2601.07894">arXiv</a><a href="https://github.com/NEUIR/Attention-Floating">Code</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This paper investigates the internal attention behaviors of Masked Diffusion Models (MDMs), identifying a unique "Attention Floating" mechanism where attention anchors dynamically shift across layers and denoising steps, which provides a mechanistic explanation for their superior in-context learning performance compared to autoregressive models.

</details>
{% endif %}

</div>
</div>

<!-- CARD -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/card_icml26.png' alt="Causal Autoregressive Diffusion Language Model" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ArXiv</div>
## Causal Autoregressive Diffusion Language Model

Junhao Ruan, Bei Li, Yongjing Yin, `Pengcheng Huang`, Xin Chen, Jingang Wang, Xunliang Cai, Tong Xiao†, JingBo Zhu

<p class="paper-links"><a href="https://arxiv.org/abs/2601.22031">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This paper introduces Causal Autoregressive Diffusion (CARD), a framework that unifies the training efficiency of autoregressive models with the high-throughput parallel inference of diffusion models by using a strictly causal attention mask and a dynamic decoding mechanism.

</details>
{% endif %}

</div>
</div>

<!-- TAR_CCL -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/tar_ccl24.png' alt="Translate-and-Revise: Boosting Large Language Models for Constrained Translation" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">CCL 2024</div>

## Translate-and-Revise: Boosting Large Language Models for Constrained Translation

`Pengcheng Huang`, Yongyu Mu, Yuzhang Wu, Bei Li, Chunyang Xiao, Tong Xiao†, Jingbo Zhu

<p class="paper-links"><a href="https://arxiv.org/abs/2407.13164">arXiv</a><a href="https://aclanthology.org/2024.ccl-1.82/">CCL 2024</a><a href="https://passionate11.github.io/Translate-and-Revise-project-page/">Project Page</a>{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/terminology-constrained-translation">Try the Glossary Checker</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2407.13164">Full text (arXiv HTML)</a><a href="https://api.crossref.org/works/10.1007/978-981-97-8367-0_8/transform/application/x-bibtex">Springer BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work discovers that large language models (LLMs) prompted for constrained translation often ignore or violate specified lexical or structural constraints—partly because they’re overly confident and let their own fluency priorities override constraint satisfaction—and Translate‑and‑Revise remedies this by adding a revision process that prompts the model to identify unmet constraints and correct its output, yielding ~15% improvement in constraint translation accuracy and surpassing NMT baselines.

</details>
{% endif %}

</div>
</div>

<!-- speech grpo -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/speech_grpo.png' alt="RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">IJCNN 2026</div>
## RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF

Qing Yang, Zhenghao Liu†, Junxin Wang, Yangfan Du, `Pengcheng Huang`, Tong Xiao

<p class="paper-links"><a href="https://arxiv.org/abs/2510.14628">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This paper proposes RLAIF-SPA, a framework that enhances the emotional expressiveness and prosodic naturalness of LLM-based speech synthesis by using Reinforcement Learning from AI Feedback to optimize semantic accuracy and fine-grained prosodic alignment.

</details>
{% endif %}

</div>
</div>

<!-- memosight_arxiv26 -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/memosight_arxiv26.png' alt="MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">ArXiv</div>

## MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration

Xinyu Liu, Xin Liu, Bo Jin, Runsong Zhao, `Pengcheng Huang`, Junhao Ruan, Bei Li, Chunyang Xiao, Chenglong Wang, Tong Xiao, Jingbo Zhu

<p class="paper-links"><a href="https://arxiv.org/abs/2604.14889">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work proposes MemoSight, which unifies context compression (memory tokens) and multi-token prediction (foresight tokens) in one minimalist special-token design with token-specific positional layouts; on four reasoning benchmarks it cuts the KV cache by up to 66% and speeds up inference by 56% with under a 3% drop in average accuracy.

</details>
{% endif %}

</div>
</div>

<!-- hybridthinker_arxiv26 -->
<div class='paper-box'>
{% if page.publication_view == 'full' %}
<div class='paper-box-image'><div><img loading='lazy' src='/images/paper/hybridthinker_arxiv26.png' alt="HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps" width="100%"></div></div>
{% endif %}
<div class='paper-box-text' markdown="1">
<div class="badge">EMNLP 2026</div>

## HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps

Xin Liu\*, Runsong Zhao\*, Xinyu Liu, Junhao Ruan, `Pengcheng Huang`, Shichao Dong, Chunyang Xiao, Chenglong Wang, Changliang Li, Jingbo Zhu, Tong Xiao†

<p class="paper-links"><a href="https://arxiv.org/abs/2606.03768">arXiv</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

- This work proposes HybridThinker, which compresses chain-of-thought steps into memory tokens while temporarily keeping the raw steps for fine-grained detail, and trains with a hybrid attention scheme that masks some steps so the model must compress and retrieve through memory tokens; it matches the uncompressed baseline on 4 reasoning benchmarks and beats prior CoT compression by 5.8 points on average.

</details>
{% endif %}

</div>
</div>

{% endif %}

{% unless page.publication_view == 'full' %}
<p class="all-publications-link"><a href="/publications/" target="_self">View all 19 publications →</a></p>
{% endunless %}
