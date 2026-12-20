{% if page.publication_view == 'full' %}
<section class="pubs-section" aria-labelledby="publications">
  <h1 id="publications" class="pubs-page-title" tabindex="-1">Publications</h1>
  <div class="pubs-intro-bar">
    <p class="pubs-intro-links">
      <a href="/research-questions/" target="_self">Find by research question</a>
      <span aria-hidden="true">·</span>
      <a href="#quickstart" target="_self">30-Second Reproduction Quickstart</a>
      <span aria-hidden="true">·</span>
      <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ">Google Scholar</a>
    </p>
    <p class="publication-note">* Equal contribution; † Corresponding author.</p>
  </div>
{% else %}
<section class="home-section" aria-labelledby="publications">
  <div class="section-head">
    <h2 id="publications" class="section-title" tabindex="-1">Selected Publications</h2>
    <a class="section-more-link" href="/publications/" target="_self">All 19 publications →</a>
  </div>
  <p class="publication-note">Full list on <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ">Google Scholar</a> · * Equal contribution; † Corresponding author.</p>
{% endif %}


<!-- ec2bench -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: EC²-Bench (EC2-Bench): Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution"><img loading="lazy" src="/images/paper/ec2bench_arxiv26.png" alt="EC²-Bench (EC2-Bench): Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ICLR 2027</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="empowering-edge-agents-a-systematic-analysis-of-edge-cloud-collaboration-in-llm-agent-execution"><a href="https://arxiv.org/abs/2610.17816">Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution</a></h2>
{% else %}
<h3 class="paper-title" id="empowering-edge-agents-a-systematic-analysis-of-edge-cloud-collaboration-in-llm-agent-execution"><a href="https://arxiv.org/abs/2610.17816">Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Shixin Ren, Shi Yu, Sijia Yao, Yukun Yan†, Chaojun Xiao†, Maosong Sun</p>
{% else %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Shixin Ren, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">A systematic study of when and how edge agents should collaborate with the cloud. Ships an OpenClaw-free pure-stdlib <code>simple_agent/</code> backend (<code>ec2-simple-agent --mock</code>) and slim <code>Dockerfile.simple</code>.</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2610.17816">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/EC2-Bench">Code</a><a href="https://passionate11.github.io/ec2-bench-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://huggingface.co/datasets/chengpingan/EC2-Bench">Dataset</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/ec2-bench-protocol/" target="_self">Evaluation Protocol</a><a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">Lab Announcement</a><a href="https://huggingface.co/spaces/chengpingan/edge-cloud-agent-routing">Edge-Cloud Routing Explorer</a><a href="https://arxiv.org/html/2610.17816">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2610.17816">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work introduces EC²-Bench (EC2-Bench), a benchmark for edge–cloud collaboration in long-horizon LLM agents with 128 executable digital-workspace tasks (100 privacy-annotated), jointly measuring task performance, resource usage and privacy exposure. It shows that collaboration balances the three, that stronger edge models close the performance gap but not the privacy gap, and that the preferred collaboration mode shifts from external routing toward edge-controlled cloud advisory as edge capability grows.</p></details>
{% endif %}
</div>
</div>

<!-- Uncode_acl -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Empirical Analysis of Decoding Biases in Masked Diffusion Models"><img loading="lazy" src="/images/paper/uncode_acl26.png" alt="Empirical Analysis of Decoding Biases in Masked Diffusion Models"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ACL 2026</span><span class="paper-oral">Oral</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="empirical-analysis-of-decoding-biases-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.acl-long.311/">Empirical Analysis of Decoding Biases in Masked Diffusion Models</a></h2>
{% else %}
<h3 class="paper-title" id="empirical-analysis-of-decoding-biases-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.acl-long.311/">Empirical Analysis of Decoding Biases in Masked Diffusion Models</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Tianming Liu, Zhenghao Liu†, Yukun Yan, Shuo Wang, Tong Xiao, Zulong Chen, Maosong Sun</p>
{% else %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Tianming Liu, Zhenghao Liu†, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Training-free decoding calibration for masked diffusion language models. 30-second CPU demo via <code>pip install -e . &amp;&amp; uncode-demo</code>.</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.acl-long.311/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2508.13021">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/Uncode">Code</a><a href="https://passionate11.github.io/Uncode-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/unmasking-order/" target="_self">Unmasking Order Guide</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/unmasking-order-in-diffusion-language-models">Decoding Order Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13021">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.acl-long.311.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work reveals two systematic decoding biases in Masked Diffusion Models — rigid boundary bias and trivial token bias — and proposes Uncode (a.k.a. PC-Sampler, the name of its arXiv v1), a lightweight calibration framework that reshapes unmasking priorities via positional and semantic priors, outperforming existing decoding strategies by over 7% on average and achieving performance comparable to autoregressive models.</p></details>
{% endif %}
</div>
</div>

<!-- PamramMute_nips -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/parammute_nips25.png" alt="ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">NeurIPS 2025</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="parammute-suppressing-knowledge-critical-ffns-for-faithful-retrieval-augmented-generation"><a href="https://doi.org/10.52202/085713-3356">ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation</a></h2>
{% else %}
<h3 class="paper-title" id="parammute-suppressing-knowledge-critical-ffns-for-faithful-retrieval-augmented-generation"><a href="https://doi.org/10.52202/085713-3356">ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Yukun Yan, Haiyan Zhao, Xiaoyuan Yi, Hao Chen, Zhiyuan Liu, Maosong Sun, Tong Xiao, Ge Yu, Chenyan Xiong</p>
{% else %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Yukun Yan, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Suppressing knowledge-critical FFNs for more faithful retrieval-augmented generation. Zero-GPU <code>parammute-eval</code> + zero-vendor stock-<code>transformers</code> FFN hook.</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://doi.org/10.52202/085713-3356">{% if page.publication_view == 'full' %}NeurIPS{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2502.15543">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/ParamMute">Code</a><a href="https://passionate11.github.io/ParamMute-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/rag-knowledge-conflicts/" target="_self">Knowledge Conflict Guide</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/rag-knowledge-conflicts">RAG Conflict Examples</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.15543">Full text (arXiv HTML)</a><a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Bibtex-Conference.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work presents ParamMute (a.k.a. PIP-KAG, the title of its early arXiv versions), a novel framework for enhancing the faithfulness of Retrieval-Augmented Generation. By identifying and suppressing unfaithfulness-associated feed-forward networks (FFNs), and incorporating a knowledge preference adaptation module, ParamMute effectively steers language models to better leverage retrieved evidence, paving the way for more reliable and trustworthy RAG systems.</p></details>
{% endif %}
</div>
</div>

<!-- spark_iclr27 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/spark_arxiv26.png" alt="SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ICLR 2027</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="spark-adaptive-parametric-knowledge-participation-for-faithful-retrieval-augmented-generation"><a href="https://arxiv.org/abs/2606.27786">SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation</a></h2>
{% else %}
<h3 class="paper-title" id="spark-adaptive-parametric-knowledge-participation-for-faithful-retrieval-augmented-generation"><a href="https://arxiv.org/abs/2606.27786">SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors">Ruochang Li*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, Yukun Yan, Huiyuan Xie, Yu Gu, Ge Yu, Maosong Sun</p>
{% else %}
<p class="paper-authors">Ruochang Li*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Lightweight latent participation policy (&lt;0.01% trainable parameters, frozen backbone) that modulates layer-wise FFN contributions for faithful RAG (+3.49% MRQA average over strongest baseline, MMLU preserved).</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2606.27786">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/SPARK">Code</a><a href="/papers/spark/" target="_self">{% if page.publication_view == 'full' %}Paper Note{% else %}Note{% endif %}</a>{% if page.publication_view == 'full' %}<a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">Lab Announcement</a><a href="/rag-knowledge-conflicts/" target="_self">Knowledge Conflict Guide</a><a href="/research-data/rag-participation-policy/" target="_self">Training Data</a><a href="https://arxiv.org/html/2606.27786">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2606.27786v3">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work presents SPARK (a.k.a. SHIFT, the title of its arXiv v1), which formulates parametric knowledge control in RAG as learning a latent participation policy: a lightweight policy (&lt;0.01% extra trainable parameters) trained with a faithfulness-oriented reward dynamically modulates FFN-mediated parametric knowledge while keeping the backbone LLM completely frozen, outperforming baselines across six MRQA datasets (+3.49% average over the strongest baseline) and out-of-domain ConfiQA while preserving MMLU general capabilities.</p></details>
{% endif %}
</div>
</div>

<!-- Expandr_EMNLP_oral -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance"><img loading="lazy" src="/images/paper/expandr_emnlp25.png" alt="ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2025</span><span class="paper-oral">Oral</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="expandr-teaching-dense-retrievers-beyond-queries-with-llm-guidance"><a href="https://aclanthology.org/2025.emnlp-main.963/">ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance</a></h2>
{% else %}
<h3 class="paper-title" id="expandr-teaching-dense-retrievers-beyond-queries-with-llm-guidance"><a href="https://aclanthology.org/2025.emnlp-main.963/">ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors">Sijia Yao*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, Yu Gu, Yukun Yan, Shi Yu, Ge Yu</p>
{% else %}
<p class="paper-authors">Sijia Yao*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Jointly learning query expansion and dense retrieval with LLM guidance. MIT-licensed with 30-second CPU FAISS demo and 14-BEIR Quora audit.</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2025.emnlp-main.963/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2502.17057">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/ExpandR">Code</a><a href="https://passionate11.github.io/ExpandR-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/expandr/" target="_self">14-BEIR Verification</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/query-expansion-for-dense-retrieval">Query Expansion Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.17057">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2025.emnlp-main.963.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work introduces ExpandR, a unified framework that jointly trains a large language model (LLM) and a dense retriever by having the LLM generate rich query expansions and optimizing both expansion generation (via Direct Preference Optimization with combined rewards for retrieval utility and consistency) and retriever ranking performance at the same time, resulting in >5% boost over strong baselines on retrieval benchmarks.</p></details>
{% endif %}
</div>
</div>

<!-- longmab_acl26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization"><img loading="lazy" src="/images/paper/acl26_longmab.png" alt="Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ACL 2026</span><span class="paper-oral">Oral</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="chunks-as-arms-multi-armed-bandit-guided-sampling-for-long-context-llm-preference-optimization"><a href="https://aclanthology.org/2026.acl-long.161/">Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization</a></h2>
{% else %}
<h3 class="paper-title" id="chunks-as-arms-multi-armed-bandit-guided-sampling-for-long-context-llm-preference-optimization"><a href="https://aclanthology.org/2026.acl-long.161/">Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors">Shaohua Duan*, <strong class="author-self">Pengcheng Huang*</strong>, Xinze Li*, Zhenghao Liu†, Xiaoyuan Yi, Yukun Yan, Shuo Wang, Yu Gu, Ge Yu, Maosong Sun</p>
{% else %}
<p class="paper-authors">Shaohua Duan*, <strong class="author-self">Pengcheng Huang*</strong>, Xinze Li*, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Bandit-guided preference data sampling for long-context language models. MIT-licensed with 30-second CPU UCB rollout demo (<code>pip install -e . &amp;&amp; longmab-demo</code>).</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.acl-long.161/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2508.13993v2">arXiv v2</a><a class="primary-action" href="https://github.com/NEUIR/LongMab-PO">Code</a><a href="https://passionate11.github.io/LongMab-PO-project-page/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/longmab-po/" target="_self">UCB Ablation Note</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/long-context-preference-optimization">Chunk Sampling Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13993">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.acl-long.161.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work proposes LongMab, a framework that treats divided context chunks as arms of a Multi‑Armed Bandit and leverages a UCB‑guided rollout strategy to progressively identify the most informative chunk combinations for sampling high‑quality, diverse responses, which are then used to construct effective preference pairs for DPO training, achieving over 4% average improvement on long‑context reasoning benchmarks across both Llama and Qwen.</p></details>
{% endif %}
</div>
</div>

<!-- memorycard_emnlp26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering"><img loading="lazy" src="/images/paper/memorycard_arxiv26.png" alt="MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2026 Main</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="memorycard-topic-aware-multi-modal-clue-compression-for-long-video-question-answering"><a href="https://aclanthology.org/2026.emnlp-main.553/">MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering</a></h2>
{% else %}
<h3 class="paper-title" id="memorycard-topic-aware-multi-modal-clue-compression-for-long-video-question-answering"><a href="https://aclanthology.org/2026.emnlp-main.553/">MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors">Qing Yang, <strong class="author-self">Pengcheng Huang</strong>, Xinze Li, Zhenghao Liu†, Yukun Yan, Yu Gu, Ge Yu, Gang Li, Maosong Sun</p>
{% else %}
<p class="paper-authors">Qing Yang, <strong class="author-self">Pengcheng Huang</strong>, Xinze Li, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Training-free, question-agnostic video-memory compression (+3.3% visual tokens for 5.5× event coverage; 4.5× faster online QA). MIT-licensed with 30-second CPU demo (<code>pip install -e . &amp;&amp; memorycard-demo</code>).</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.emnlp-main.553/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}Paper{% endif %}</a><a href="https://arxiv.org/abs/2606.05917">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/MemoryCard">Code</a><a href="https://neuir.github.io/MemoryCard/">{% if page.publication_view == 'full' %}Project Page{% else %}Project{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/memorycard/" target="_self">Paper Note</a><a href="https://aclanthology.org/2026.emnlp-main.553.mp4">Video</a><a href="https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression">Video Memory Explorer</a><a href="https://arxiv.org/html/2606.05917">Full text (arXiv HTML)</a><a href="https://aclanthology.org/2026.emnlp-main.553.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work proposes MemoryCard, a training-free, question-agnostic video-memory framework that self-reads a long video and its aligned speech transcript once, organizes it into event-level multimodal Memory Cards (burning semantic topic, temporal span, and midpoint-aligned ASR captions onto keyframe headers), and retrieves 44 multi-resolution cards (4H+8M+32L, +3.3% visual tokens vs. 8 high-res frames) in chronological order, improving frozen VLMs across Video-MME (up to 67.2), MLVU (up to 69.4, +21.8% relative), and LongVideoBench (up to 62.0) with 4.5× faster online QA (8.75s vs. 39.7s).</p></details>
{% endif %}
</div>
</div>

<!-- sac iclr -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Autoencoding-free context compression for llms via contextual semantic anchors"><img loading="lazy" src="/images/paper/sac_iclr26.png" alt="Autoencoding-free context compression for llms via contextual semantic anchors"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ICLR 2026</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="autoencoding-free-context-compression-for-llms-via-contextual-semantic-anchors"><a href="https://arxiv.org/abs/2510.08907">Autoencoding-free context compression for llms via contextual semantic anchors</a></h2>
{% else %}
<h3 class="paper-title" id="autoencoding-free-context-compression-for-llms-via-contextual-semantic-anchors"><a href="https://arxiv.org/abs/2510.08907">Autoencoding-free context compression for llms via contextual semantic anchors</a></h3>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-authors">Xin Liu*, Runsong Zhao*, <strong class="author-self">Pengcheng Huang</strong>, Xinyu Liu, Junyi Xiao, Chunyang Xiao, Tong Xiao†, Shengxiang Gao, Zhengtao Yu, Jingbo Zhu</p>
{% else %}
<p class="paper-authors">Xin Liu*, Runsong Zhao*, <strong class="author-self">Pengcheng Huang</strong>, et&nbsp;al.</p>
{% endif %}
{% if page.publication_view == 'full' %}
<p class="paper-takeaway">Efficient context compression with contextual semantic anchors.</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2510.08907">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This paper introduces Semantic-Anchor Compression (SAC), a novel method that achieves efficient context compression for LLMs by directly selecting and aggregating information into contextual "anchor tokens," bypassing the limitations of traditional autoencoding-based training.</p></details>
{% endif %}
</div>
</div>

{% if page.publication_view == 'full' %}


<!-- Tool master -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction"><img loading="lazy" src="/images/paper/toolmaster_acl26.png" alt="Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue preprint">arXiv</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="teaching-llms-to-learn-tool-trialing-and-execution-through-environment-interaction"><a href="https://arxiv.org/abs/2601.12762">Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction</a></h2>
{% else %}
<h3 class="paper-title" id="teaching-llms-to-learn-tool-trialing-and-execution-through-environment-interaction"><a href="https://arxiv.org/abs/2601.12762">Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction</a></h3>
{% endif %}
<p class="paper-authors">Xingjie Gao*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, Yukun Yan, Shuo Wang, Zulong Chen, Chen Qian, Ge Yu, Yu Gu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2601.12762">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/ToolMaster">Code</a>{% if page.publication_view == 'full' %}<a href="/papers/toolmaster/" target="_self">Project Page</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/llm-tool-use-generalization">Tool Use Explorer</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2601.12762">Full text (arXiv HTML)</a><a href="https://arxiv.org/bibtex/2601.12762">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This paper proposes ToolMaster, a framework that enables LLMs to master complex tool usage by shifting from passive imitation of expert trajectories to an active trial-and-execution paradigm, where models learn to explore and self-correct through direct environment interaction.</p></details>
{% endif %}
</div>
</div>

<!-- Forgetting_curve_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Forgetting curve: A reliable method for evaluating memorization capability for long-context models"><img loading="lazy" src="/images/paper/forget_emnlp24.png" alt="Forgetting curve: A reliable method for evaluating memorization capability for long-context models"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2024</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="forgetting-curve-a-reliable-method-for-evaluating-memorization-capability-for-long-context-models"><a href="https://arxiv.org/abs/2410.04727">Forgetting curve: A reliable method for evaluating memorization capability for long-context models</a></h2>
{% else %}
<h3 class="paper-title" id="forgetting-curve-a-reliable-method-for-evaluating-memorization-capability-for-long-context-models"><a href="https://arxiv.org/abs/2410.04727">Forgetting curve: A reliable method for evaluating memorization capability for long-context models</a></h3>
{% endif %}
<p class="paper-authors">Xinyu Liu, Runsong Zhao, <strong class="author-self">Pengcheng Huang</strong>, Chunyang Xiao, Bei Li, Jingang Wang, Tong Xiao†, Jingbo Zhu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2410.04727">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work discovered that existing methods for measuring memorization in long‑context models (e.g. via perplexity or “needle in a haystack” tasks) are unreliable—being overly sensitive to prompts, corpora, or downstream tasks—and proposes the Forgetting Curve, a prompt‑free, robust metric based on comparing copy accuracy vs. LM accuracy over prefixes to more faithfully capture a model’s memory over long contexts, revealing that many claimed context extension techniques may not truly improve memorization for very long inputs.</p></details>
{% endif %}
</div>
</div>

<!-- positionid_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models"><img loading="lazy" src="/images/paper/position_id_emnlp25.png" alt="Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2025</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="position-ids-matter-an-enhanced-position-layout-for-efficient-context-compression-in-large-language-models"><a href="https://arxiv.org/abs/2409.14364">Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models</a></h2>
{% else %}
<h3 class="paper-title" id="position-ids-matter-an-enhanced-position-layout-for-efficient-context-compression-in-large-language-models"><a href="https://arxiv.org/abs/2409.14364">Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models</a></h3>
{% endif %}
<p class="paper-authors">Runsong Zhao, Xin Liu, Xinyu Liu, <strong class="author-self">Pengcheng Huang</strong>, Chunyang Xiao, Tong Xiao†, Jingbo Zhu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2409.14364">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work identifies that existing LLM context‑compression methods like ICAE suffer from suboptimal position identifier layouts for compressed tokens and that the auto‑encoding loss alone insufficiently promotes memorization; it then proposes spreading position identifiers uniformly across input and introducing a “compression loss” focused purely on memorization, enabling much higher compression ratios (up to ~15× vs 4×) while retaining reconstruction and downstream performance.</p></details>
{% endif %}
</div>
</div>

<!-- rag_survey -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Knowledge Intensive Agents"><img loading="lazy" src="/images/paper/survey.png" alt="Knowledge Intensive Agents"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">AI Open 2025</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="knowledge-intensive-agents"><a href="https://papers.ssrn.com/sol3/Delivery.cfm/81afde5f-fbd1-4635-b582-7ac104b3322a-MECA.pdf?abstractid=5459034&amp;mirid=1">Knowledge Intensive Agents</a></h2>
{% else %}
<h3 class="paper-title" id="knowledge-intensive-agents"><a href="https://papers.ssrn.com/sol3/Delivery.cfm/81afde5f-fbd1-4635-b582-7ac104b3322a-MECA.pdf?abstractid=5459034&amp;mirid=1">Knowledge Intensive Agents</a></h3>
{% endif %}
<p class="paper-authors">Zhenghao Liu†, <strong class="author-self">Pengcheng Huang</strong>, Zhipeng Xu, Xinze Li, Shuliang Liu, Chunyi Peng, Haidong Xin, Yukun Yan, Shuo Wang, Xu Han, Zhiyuan Liu, Maosong Sun, Yu Gu, Ge Yu</p>
<p class="paper-links"><a class="primary-action" href="https://papers.ssrn.com/sol3/Delivery.cfm/81afde5f-fbd1-4635-b582-7ac104b3322a-MECA.pdf?abstractid=5459034&amp;mirid=1">PDF</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work provides a comprehensive overview of Retrieval-Augmented Generation from an agentic perspective, categorizing knowledge-intensive agents into acquisition and utilization roles, and highlighting future directions for joint optimization in multi-agent RAG systems.</p></details>
{% endif %}
</div>
</div>

<!-- ClueAnchor_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/clueanchor_emnlp25.png" alt="ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2025</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="clueanchor-clue-anchored-knowledge-reasoning-exploration-and-optimization-for-retrieval-augmented-generation"><a href="https://arxiv.org/abs/2505.24388">ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation</a></h2>
{% else %}
<h3 class="paper-title" id="clueanchor-clue-anchored-knowledge-reasoning-exploration-and-optimization-for-retrieval-augmented-generation"><a href="https://arxiv.org/abs/2505.24388">ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation</a></h3>
{% endif %}
<p class="paper-authors">Hao Chen, Yukun Yan, Sen Mei, Wanxiang Che, Zhenghao Liu, Qi Shi, Xinze Li, Yuchun Fan, <strong class="author-self">Pengcheng Huang</strong>, Qiushi Xiong, Zhiyuan Liu, Maosong Sun</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2505.24388">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work discovered that RAG systems often under‐utilize retrieved documents because critical evidence (“clues”) is implicit, dispersed, or obscured by noise, and ClueAnchor addresses this by first extracting key clues from the retrieved content, generating multiple reasoning paths under different knowledge configurations (internal, external, and clue‑anchored), and then using reward‑based preference optimization to select the most effective path — yielding much better reasoning completeness and robustness.</p></details>
{% endif %}
</div>
</div>

<!-- attn floating mdm -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Revealing the Attention Floating Mechanism in Masked Diffusion Models"><img loading="lazy" src="/images/paper/attn_floating_acl26.png" alt="Revealing the Attention Floating Mechanism in Masked Diffusion Models"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ACL 2026 Findings</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="revealing-the-attention-floating-mechanism-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.findings-acl.404/">Revealing the Attention Floating Mechanism in Masked Diffusion Models</a></h2>
{% else %}
<h3 class="paper-title" id="revealing-the-attention-floating-mechanism-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.findings-acl.404/">Revealing the Attention Floating Mechanism in Masked Diffusion Models</a></h3>
{% endif %}
<p class="paper-authors">Xin Dai, <strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Shuo Wang, Yukun Yan, Chaojun Xiao, Yu Gu, Ge Yu, Maosong Sun</p>
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.findings-acl.404/">ACL Anthology</a><a href="https://arxiv.org/abs/2601.07894">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/Attention-Floating">Code</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This paper investigates the internal attention behaviors of Masked Diffusion Models (MDMs), identifying a unique "Attention Floating" mechanism where attention anchors dynamically shift across layers and denoising steps, which provides a mechanistic explanation for their superior in-context learning performance compared to autoregressive models.</p></details>
{% endif %}
</div>
</div>

<!-- CARD -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Causal Autoregressive Diffusion Language Model"><img loading="lazy" src="/images/paper/card_icml26.png" alt="Causal Autoregressive Diffusion Language Model"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue preprint">arXiv</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="causal-autoregressive-diffusion-language-model"><a href="https://arxiv.org/abs/2601.22031">Causal Autoregressive Diffusion Language Model</a></h2>
{% else %}
<h3 class="paper-title" id="causal-autoregressive-diffusion-language-model"><a href="https://arxiv.org/abs/2601.22031">Causal Autoregressive Diffusion Language Model</a></h3>
{% endif %}
<p class="paper-authors">Junhao Ruan, Bei Li, Yongjing Yin, <strong class="author-self">Pengcheng Huang</strong>, Xin Chen, Jingang Wang, Xunliang Cai, Tong Xiao†, JingBo Zhu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2601.22031">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This paper introduces Causal Autoregressive Diffusion (CARD), a framework that unifies the training efficiency of autoregressive models with the high-throughput parallel inference of diffusion models by using a strictly causal attention mask and a dynamic decoding mechanism.</p></details>
{% endif %}
</div>
</div>

<!-- TAR_CCL -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: Translate-and-Revise: Boosting Large Language Models for Constrained Translation"><img loading="lazy" src="/images/paper/tar_ccl24.png" alt="Translate-and-Revise: Boosting Large Language Models for Constrained Translation"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">CCL 2024</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="translate-and-revise-boosting-large-language-models-for-constrained-translation"><a href="https://aclanthology.org/2024.ccl-1.82/">Translate-and-Revise: Boosting Large Language Models for Constrained Translation</a></h2>
{% else %}
<h3 class="paper-title" id="translate-and-revise-boosting-large-language-models-for-constrained-translation"><a href="https://aclanthology.org/2024.ccl-1.82/">Translate-and-Revise: Boosting Large Language Models for Constrained Translation</a></h3>
{% endif %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Yongyu Mu, Yuzhang Wu, Bei Li, Chunyang Xiao, Tong Xiao†, Jingbo Zhu</p>
<p class="paper-links"><a href="https://arxiv.org/abs/2407.13164">arXiv</a><a class="primary-action" href="https://aclanthology.org/2024.ccl-1.82/">CCL 2024</a><a href="https://passionate11.github.io/Translate-and-Revise-project-page/">Project Page</a>{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/terminology-constrained-translation">Try the Glossary Checker</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2407.13164">Full text (arXiv HTML)</a><a href="https://api.crossref.org/works/10.1007/978-981-97-8367-0_8/transform/application/x-bibtex">Springer BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work discovers that large language models (LLMs) prompted for constrained translation often ignore or violate specified lexical or structural constraints—partly because they’re overly confident and let their own fluency priorities override constraint satisfaction—and Translate‑and‑Revise remedies this by adding a revision process that prompts the model to identify unmet constraints and correct its output, yielding ~15% improvement in constraint translation accuracy and surpassing NMT baselines.</p></details>
{% endif %}
</div>
</div>

<!-- speech grpo -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF"><img loading="lazy" src="/images/paper/speech_grpo.png" alt="RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">IJCNN 2026</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="rlaif-spa-optimizing-llm-based-emotional-speech-synthesis-via-rlaif"><a href="https://arxiv.org/abs/2510.14628">RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF</a></h2>
{% else %}
<h3 class="paper-title" id="rlaif-spa-optimizing-llm-based-emotional-speech-synthesis-via-rlaif"><a href="https://arxiv.org/abs/2510.14628">RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF</a></h3>
{% endif %}
<p class="paper-authors">Qing Yang, Zhenghao Liu†, Junxin Wang, Yangfan Du, <strong class="author-self">Pengcheng Huang</strong>, Tong Xiao</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2510.14628">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This paper proposes RLAIF-SPA, a framework that enhances the emotional expressiveness and prosodic naturalness of LLM-based speech synthesis by using Reinforcement Learning from AI Feedback to optimize semantic accuracy and fine-grained prosodic alignment.</p></details>
{% endif %}
</div>
</div>

<!-- memosight_arxiv26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration"><img loading="lazy" src="/images/paper/memosight_arxiv26.png" alt="MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue preprint">arXiv</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="memosight-unifying-context-compression-and-multi-token-prediction-for-reasoning-acceleration"><a href="https://arxiv.org/abs/2604.14889">MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration</a></h2>
{% else %}
<h3 class="paper-title" id="memosight-unifying-context-compression-and-multi-token-prediction-for-reasoning-acceleration"><a href="https://arxiv.org/abs/2604.14889">MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration</a></h3>
{% endif %}
<p class="paper-authors">Xinyu Liu, Xin Liu, Bo Jin, Runsong Zhao, <strong class="author-self">Pengcheng Huang</strong>, Junhao Ruan, Bei Li, Chunyang Xiao, Chenglong Wang, Tong Xiao, Jingbo Zhu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2604.14889">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work proposes MemoSight, which unifies context compression (memory tokens) and multi-token prediction (foresight tokens) in one minimalist special-token design with token-specific positional layouts; on four reasoning benchmarks it cuts the KV cache by up to 66% and speeds up inference by 56% with under a 3% drop in average accuracy.</p></details>
{% endif %}
</div>
</div>

<!-- hybridthinker_arxiv26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="Zoom figure: HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps"><img loading="lazy" src="/images/paper/hybridthinker_arxiv26.png" alt="HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">EMNLP 2026</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="hybridthinker-efficient-chain-of-thought-reasoning-via-compressed-memory-and-transient-thought-steps"><a href="https://arxiv.org/abs/2606.03768">HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps</a></h2>
{% else %}
<h3 class="paper-title" id="hybridthinker-efficient-chain-of-thought-reasoning-via-compressed-memory-and-transient-thought-steps"><a href="https://arxiv.org/abs/2606.03768">HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps</a></h3>
{% endif %}
<p class="paper-authors">Xin Liu*, Runsong Zhao*, Xinyu Liu, Junhao Ruan, <strong class="author-self">Pengcheng Huang</strong>, Shichao Dong, Chunyang Xiao, Chenglong Wang, Changliang Li, Jingbo Zhu, Tong Xiao†</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2606.03768">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>Abstract</summary><p>This work proposes HybridThinker, which compresses chain-of-thought steps into memory tokens while temporarily keeping the raw steps for fine-grained detail, and trains with a hybrid attention scheme that masks some steps so the model must compress and retrieve through memory tokens; it matches the uncompressed baseline on 4 reasoning benchmarks and beats prior CoT compression by 5.8 points on average.</p></details>
{% endif %}
</div>
</div>

{% endif %}

{% unless page.publication_view == 'full' %}
<p class="all-publications-link"><a href="/publications/" target="_self">View all 19 publications →</a></p>
{% endunless %}
</section>
