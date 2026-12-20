{% if page.publication_view == 'full' %}
<section class="pubs-section" aria-labelledby="publications">
  <h1 id="publications" class="pubs-page-title" tabindex="-1">论文发表</h1>
  <div class="pubs-intro-bar">
    <p class="pubs-intro-links">
      <a href="/zh/research-questions/" target="_self">按研究问题查找</a>
      <span aria-hidden="true">·</span>
      <a href="#quickstart" target="_self">30 秒一键复现</a>
      <span aria-hidden="true">·</span>
      <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ&amp;hl=zh-CN">Google Scholar</a>
    </p>
    <p class="publication-note">* 表示共同一作；† 表示通讯作者。</p>
  </div>
{% else %}
<section class="home-section" aria-labelledby="publications">
  <div class="section-head">
    <h2 id="publications" class="section-title" tabindex="-1">代表论文</h2>
    <a class="section-more-link" href="/zh/publications/" target="_self">查看全部 19 篇 →</a>
  </div>
  <p class="publication-note">全部论文见 <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ&amp;hl=zh-CN">Google Scholar</a> · * 共同一作；† 通讯作者。</p>
{% endif %}


<!-- ec2bench -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：EC²-Bench (EC2-Bench): Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution"><img loading="lazy" src="/images/paper/ec2bench_arxiv26.png" alt="EC²-Bench (EC2-Bench): Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution"></button></div>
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
<p class="paper-takeaway">系统分析端侧智能体何时求助云端，以及双方如何协作。内置免 OpenClaw 的纯标准库 <code>simple_agent/</code> 后端（<code>ec2-simple-agent --mock</code>）与轻量 <code>Dockerfile.simple</code>。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2610.17816">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/EC2-Bench">代码</a><a href="https://passionate11.github.io/ec2-bench-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://huggingface.co/datasets/chengpingan/EC2-Bench">数据集</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/ec2-bench-protocol/" target="_self">评测协议</a><a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">实验室公告</a><a href="https://huggingface.co/spaces/chengpingan/edge-cloud-agent-routing">端云路由对照</a><a href="https://arxiv.org/html/2610.17816">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2610.17816">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 EC²-Bench(EC2-Bench),一个面向长程大模型智能体端云协同的基准，包含 128 个可执行的数字工作区任务(其中 100 个带隐私标注),同时评测任务表现、资源用量和隐私暴露。研究发现：端云协同能在三者之间取得更好的平衡；端侧模型越强，各策略的性能差距越小，隐私差距却没有缩小；随着端侧能力提升，更优的协同方式从外部路由转向端侧主导的云端咨询。</p></details>
{% endif %}
</div>
</div>

<!-- Uncode_acl -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Empirical Analysis of Decoding Biases in Masked Diffusion Models"><img loading="lazy" src="/images/paper/uncode_acl26.png" alt="Empirical Analysis of Decoding Biases in Masked Diffusion Models"></button></div>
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
<p class="paper-takeaway">无需训练的解码校准，改善掩码扩散语言模型的系统性解码偏差。支持 30 秒 CPU 一键演示（<code>pip install -e . &amp;&amp; uncode-demo</code>）。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.acl-long.311/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2508.13021">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/Uncode">代码</a><a href="https://passionate11.github.io/Uncode-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/unmasking-order/" target="_self">解掩码顺序导读（英文）</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/unmasking-order-in-diffusion-language-models">解码顺序对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13021">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.acl-long.311.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文揭示了掩码扩散模型中基于不确定性解码的两个系统性偏差——刚性边界偏差和无意义词偏差，并提出 Uncode(arXiv 初版名为 PC-Sampler),一个通过位置轨迹先验和语义信息先验重塑解码优先级的轻量级校准框架，平均性能提升超过 7%，达到与同规模自回归模型可比的效果。</p></details>
{% endif %}
</div>
</div>

<!-- PamramMute_nips -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/parammute_nips25.png" alt="ParamMute: Suppressing Knowledge-Critical FFNs for Faithful Retrieval-Augmented Generation"></button></div>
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
<p class="paper-takeaway">抑制知识关键前馈网络，提升检索增强生成的忠实性。支持零 GPU <code>parammute-eval</code> 评测与免魔改源码的标准 <code>transformers</code> FFN Hook。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://doi.org/10.52202/085713-3356">{% if page.publication_view == 'full' %}NeurIPS{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2502.15543">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/ParamMute">代码</a><a href="https://passionate11.github.io/ParamMute-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/rag-knowledge-conflicts/" target="_self">知识冲突导读（英文）</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/rag-knowledge-conflicts">RAG 知识冲突案例</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.15543">预印本全文（HTML）</a><a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Bibtex-Conference.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 ParamMute(arXiv 初版名为 PIP-KAG),通过识别并抑制与不忠实生成相关的前馈网络（FFN），并引入知识偏好适配模块，有效引导语言模型更好地利用检索到的证据，提升检索增强生成的忠实性。</p></details>
{% endif %}
</div>
</div>

<!-- spark_iclr27 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/spark_arxiv26.png" alt="SPARK: Adaptive Parametric Knowledge Participation for Faithful Retrieval-Augmented Generation"></button></div>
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
<p class="paper-takeaway">冻结骨干 LLM，仅引入 &lt;0.01% 可训练参数的轻量参与策略逐层调制 FFN 参数知识贡献，提升忠实 RAG（MRQA 平均领先最强基线 +3.49%，MMLU 通用能力基本持平）。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2606.27786">arXiv</a><a class="primary-action" href="https://github.com/OpenBMB/SPARK">代码</a><a href="/papers/spark/" target="_self">{% if page.publication_view == 'full' %}论文导读{% else %}导读{% endif %}</a>{% if page.publication_view == 'full' %}<a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">实验室公告</a><a href="/rag-knowledge-conflicts/" target="_self">知识冲突导读（英文）</a><a href="/research-data/rag-participation-policy/" target="_self">训练数据</a><a href="https://arxiv.org/html/2606.27786">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2606.27786v3">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 SPARK（arXiv 初版名为 SHIFT），把 RAG 中参数知识的调控建模为潜在参与策略学习：骨干 LLM 全程冻结，由仅占 0.01% 以内额外参数的轻量策略以忠实度奖励训练，在生成过程中逐层动态调节 FFN 介导的参数知识贡献，在六个 MRQA 数据集上平均领先最强基线 3.49%、在域外 ConfiQA 上持续占优，且 MMLU 通用能力基本持平。</p></details>
{% endif %}
</div>
</div>

<!-- Expandr_EMNLP_oral -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance"><img loading="lazy" src="/images/paper/expandr_emnlp25.png" alt="ExpandR: Teaching Dense Retrievers Beyond Queries with LLM Guidance"></button></div>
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
<p class="paper-takeaway">在大语言模型指导下联合优化查询扩展与稠密检索。采用 MIT 协议，支持 30 秒 CPU FAISS 演示与 14-BEIR Quora 核验。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2025.emnlp-main.963/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2502.17057">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/ExpandR">代码</a><a href="https://passionate11.github.io/ExpandR-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/expandr/" target="_self">14-BEIR 复核导读</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/query-expansion-for-dense-retrieval">查询扩展对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.17057">预印本全文（HTML）</a><a href="https://aclanthology.org/2025.emnlp-main.963.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 ExpandR，一个联合训练大语言模型和稠密检索器的统一框架，通过让 LLM 生成丰富的查询扩展，并同时优化扩展生成和检索排序性能，在检索基准上比强基线提升超 5%。</p></details>
{% endif %}
</div>
</div>

<!-- longmab_acl26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization"><img loading="lazy" src="/images/paper/acl26_longmab.png" alt="Chunks as Arms: Multi-Armed Bandit-Guided Sampling for Long-Context LLM Preference Optimization"></button></div>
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
<p class="paper-takeaway">以多臂老虎机 UCB 策略采样长上下文偏好数据。采用 MIT 协议，支持 30 秒 CPU 演示（<code>pip install -e . &amp;&amp; longmab-demo</code>）。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.acl-long.161/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2508.13993v2">arXiv v2</a><a class="primary-action" href="https://github.com/NEUIR/LongMab-PO">代码</a><a href="https://passionate11.github.io/LongMab-PO-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/longmab-po/" target="_self">UCB 消融导读</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/long-context-preference-optimization">长上下文采样对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13993">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.acl-long.161.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 LongMab，将长上下文分块视为多臂老虎机的臂，通过 UCB 引导的采样策略渐进识别最具信息量的分块组合，生成高质量多样化响应并构建偏好对用于 DPO 训练，在 Llama 和 Qwen 上平均提升超 4%。</p></details>
{% endif %}
</div>
</div>

<!-- memorycard_emnlp26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering"><img loading="lazy" src="/images/paper/memorycard_arxiv26.png" alt="MemoryCard: Topic-Aware Multi-Modal Clue Compression for Long-Video Question Answering"></button></div>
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
<p class="paper-takeaway">无需训练、问题无关的长视频记忆压缩框架（+3.3% 视觉 Token 覆盖 5.5× 事件卡片，在线问答提速 4.5×）。MIT 协议开源，支持 30 秒 CPU 演示（<code>pip install -e . &amp;&amp; memorycard-demo</code>）。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.emnlp-main.553/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2606.05917">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/MemoryCard">代码</a><a href="https://neuir.github.io/MemoryCard/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/memorycard/" target="_self">论文导读</a><a href="https://aclanthology.org/2026.emnlp-main.553.mp4">演讲视频</a><a href="https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression">长视频记忆对照</a><a href="https://arxiv.org/html/2606.05917">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.emnlp-main.553.bib">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 MemoryCard，对长视频及其对齐语音字幕一次性进行问题无关“自读”，按话题/事件切分为语义单元并将主题、时间区间与严格中点对齐语音渲染进关键帧顶部标题条形成统一多模态记忆卡片；在线问答时按 4H+8M+32L（+3.3% 视觉 Token）检索 44 张卡片并恢复时序，在 Video-MME（最高 67.2）、MLVU（最高 69.4，相对提升 +21.8%）和 LongVideoBench（最高 62.0）上稳定提升冻结多模态模型，同时实现 4.5× 在线问答加速（8.75s vs. 39.7s）。</p></details>
{% endif %}
</div>
</div>

<!-- sac iclr -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Autoencoding-free context compression for llms via contextual semantic anchors"><img loading="lazy" src="/images/paper/sac_iclr26.png" alt="Autoencoding-free context compression for llms via contextual semantic anchors"></button></div>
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
<p class="paper-takeaway">通过上下文语义锚点实现高效的上下文压缩。</p>
{% endif %}
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2510.08907">arXiv</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出语义锚点压缩（SAC），一种无需自编码训练的上下文压缩方法，通过直接选择并聚合信息到上下文"锚点词"中，实现高效的大语言模型上下文压缩。</p></details>
{% endif %}
</div>
</div>

{% if page.publication_view == 'full' %}


<!-- Tool master -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction"><img loading="lazy" src="/images/paper/toolmaster_acl26.png" alt="Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue preprint">arXiv</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="teaching-llms-to-learn-tool-trialing-and-execution-through-environment-interaction"><a href="https://arxiv.org/abs/2601.12762">Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction</a></h2>
{% else %}
<h3 class="paper-title" id="teaching-llms-to-learn-tool-trialing-and-execution-through-environment-interaction"><a href="https://arxiv.org/abs/2601.12762">Teaching LLMs to Learn Tool Trialing and Execution through Environment Interaction</a></h3>
{% endif %}
<p class="paper-authors">Xingjie Gao*, <strong class="author-self">Pengcheng Huang*</strong>, Zhenghao Liu†, Yukun Yan, Shuo Wang, Zulong Chen, Chen Qian, Ge Yu, Yu Gu</p>
<p class="paper-links"><a class="primary-action" href="https://arxiv.org/abs/2601.12762">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/ToolMaster">代码</a>{% if page.publication_view == 'full' %}<a href="/papers/toolmaster/" target="_self">项目页</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/llm-tool-use-generalization">工具泛化案例</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2601.12762">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2601.12762">BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 ToolMaster，通过将被动模仿专家轨迹转变为主动试错执行的范式，使大语言模型在与环境的直接交互中学习探索和自我纠正，从而掌握复杂工具使用。</p></details>
{% endif %}
</div>
</div>

<!-- Forgetting_curve_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Forgetting curve: A reliable method for evaluating memorization capability for long-context models"><img loading="lazy" src="/images/paper/forget_emnlp24.png" alt="Forgetting curve: A reliable method for evaluating memorization capability for long-context models"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文发现现有长上下文模型的记忆能力评估方法（如困惑度、"大海捞针"任务）不够可靠，提出遗忘曲线——一种基于拷贝准确率与语言模型准确率对比的无提示鲁棒指标，更忠实地衡量模型对长上下文的记忆能力。</p></details>
{% endif %}
</div>
</div>

<!-- positionid_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models"><img loading="lazy" src="/images/paper/position_id_emnlp25.png" alt="Position IDs Matter: An Enhanced Position Layout for Efficient Context Compression in Large Language Models"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文发现现有 LLM 上下文压缩方法（如 ICAE）在压缩词的位置编码布局上存在缺陷，提出将位置标识符均匀分布并引入专注记忆的"压缩损失"，将压缩比从 4 倍提升至约 15 倍，同时保持重建和下游任务性能。</p></details>
{% endif %}
</div>
</div>

<!-- rag_survey -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Knowledge Intensive Agents"><img loading="lazy" src="/images/paper/survey.png" alt="Knowledge Intensive Agents"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文从智能体视角对检索增强生成进行了全面综述，将知识密集型智能体分为知识获取和知识利用两类角色，并指出多智能体 RAG 系统联合优化的未来方向。</p></details>
{% endif %}
</div>
</div>

<!-- ClueAnchor_EMNLP -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation"><img loading="lazy" src="/images/paper/clueanchor_emnlp25.png" alt="ClueAnchor: Clue-Anchored Knowledge Reasoning Exploration and Optimization for Retrieval-Augmented Generation"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文发现 RAG 系统常因关键证据隐含、分散或被噪声掩盖而未能充分利用检索文档，ClueAnchor 通过提取关键线索、在不同知识配置下生成多条推理路径，再通过基于奖励的偏好优化选择最优路径，显著提升推理完整性和鲁棒性。</p></details>
{% endif %}
</div>
</div>

<!-- attn floating mdm -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Revealing the Attention Floating Mechanism in Masked Diffusion Models"><img loading="lazy" src="/images/paper/attn_floating_acl26.png" alt="Revealing the Attention Floating Mechanism in Masked Diffusion Models"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">ACL 2026 Findings</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="revealing-the-attention-floating-mechanism-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.findings-acl.404/">Revealing the Attention Floating Mechanism in Masked Diffusion Models</a></h2>
{% else %}
<h3 class="paper-title" id="revealing-the-attention-floating-mechanism-in-masked-diffusion-models"><a href="https://aclanthology.org/2026.findings-acl.404/">Revealing the Attention Floating Mechanism in Masked Diffusion Models</a></h3>
{% endif %}
<p class="paper-authors">Xin Dai, <strong class="author-self">Pengcheng Huang</strong>, Zhenghao Liu†, Shuo Wang, Yukun Yan, Chaojun Xiao, Yu Gu, Ge Yu, Maosong Sun</p>
<p class="paper-links"><a class="primary-action" href="https://aclanthology.org/2026.findings-acl.404/">ACL Anthology</a><a href="https://arxiv.org/abs/2601.07894">arXiv</a><a class="primary-action" href="https://github.com/NEUIR/Attention-Floating">代码</a></p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文研究了掩码扩散模型的内部注意力行为，发现了独特的"注意力漂浮"机制——注意力锚点在层和去噪步之间动态漂移，为其优于自回归模型的上下文学习能力提供了机理层面的解释。</p></details>
{% endif %}
</div>
</div>

<!-- CARD -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Causal Autoregressive Diffusion Language Model"><img loading="lazy" src="/images/paper/card_icml26.png" alt="Causal Autoregressive Diffusion Language Model"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出因果自回归扩散模型（CARD），通过严格的因果注意力掩码和动态解码机制，将自回归模型的训练效率与扩散模型的高吞吐并行推理统一在一个框架中。</p></details>
{% endif %}
</div>
</div>

<!-- TAR_CCL -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：Translate-and-Revise: Boosting Large Language Models for Constrained Translation"><img loading="lazy" src="/images/paper/tar_ccl24.png" alt="Translate-and-Revise: Boosting Large Language Models for Constrained Translation"></button></div>
{% endif %}
<div class="paper-box-text">
<div class="paper-meta"><span class="venue">CCL 2024</span></div>
{% if page.publication_view == 'full' %}
<h2 class="paper-title" id="translate-and-revise-boosting-large-language-models-for-constrained-translation"><a href="https://aclanthology.org/2024.ccl-1.82/">Translate-and-Revise: Boosting Large Language Models for Constrained Translation</a></h2>
{% else %}
<h3 class="paper-title" id="translate-and-revise-boosting-large-language-models-for-constrained-translation"><a href="https://aclanthology.org/2024.ccl-1.82/">Translate-and-Revise: Boosting Large Language Models for Constrained Translation</a></h3>
{% endif %}
<p class="paper-authors"><strong class="author-self">Pengcheng Huang</strong>, Yongyu Mu, Yuzhang Wu, Bei Li, Chunyang Xiao, Tong Xiao†, Jingbo Zhu</p>
<p class="paper-links"><a href="https://arxiv.org/abs/2407.13164">arXiv</a><a class="primary-action" href="https://aclanthology.org/2024.ccl-1.82/">CCL 2024</a><a href="https://passionate11.github.io/Translate-and-Revise-project-page/">项目主页</a>{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/terminology-constrained-translation">试用术语检查</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2407.13164">预印本全文（HTML）</a><a href="https://api.crossref.org/works/10.1007/978-981-97-8367-0_8/transform/application/x-bibtex">Springer 版 BibTeX</a>{% endif %}</p>
{% if page.publication_view == 'full' %}
<details class="paper-abstract"><summary>展开摘要</summary><p>本文发现大语言模型在约束翻译中常忽略或违反指定的词汇或结构约束，提出 Translate-and-Revise，通过添加修订过程让模型识别未满足的约束并修正输出，约束翻译准确率提升约 15%，超越神经机器翻译基线。</p></details>
{% endif %}
</div>
</div>

<!-- speech grpo -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF"><img loading="lazy" src="/images/paper/speech_grpo.png" alt="RLAIF-SPA: Optimizing LLM-based Emotional Speech Synthesis via RLAIF"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 RLAIF-SPA，通过基于 AI 反馈的强化学习优化语义准确性和细粒度韵律对齐，提升大语言模型语音合成的情感表现力和韵律自然度。</p></details>
{% endif %}
</div>
</div>

<!-- memosight_arxiv26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration"><img loading="lazy" src="/images/paper/memosight_arxiv26.png" alt="MemoSight: Unifying Context Compression and Multi Token Prediction for Reasoning Acceleration"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 MemoSight,用统一的特殊 token 设计和针对性的位置布局，把上下文压缩(记忆 token)和多 token 预测(前瞻 token)结合在一个框架中；在四个推理基准上 KV 缓存最多减少 66%,推理速度提升 56%,平均准确率下降不到 3%。</p></details>
{% endif %}
</div>
</div>

<!-- hybridthinker_arxiv26 -->
<div class="paper-box">
{% if page.publication_view == 'full' %}
<div class="paper-box-image"><button type="button" class="paper-figure-btn" aria-label="放大查看配图：HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps"><img loading="lazy" src="/images/paper/hybridthinker_arxiv26.png" alt="HybridThinker: Efficient Chain-of-Thought Reasoning via Compressed Memory and Transient Thought Steps"></button></div>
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
<details class="paper-abstract"><summary>展开摘要</summary><p>本文提出 HybridThinker,在把思维链步骤压缩为记忆 token 的同时临时保留原始步骤以提供细粒度信息，并用混合注意力训练方案遮蔽部分步骤，迫使模型通过记忆 token 完成压缩与检索；在 4 个推理基准上与不压缩的基线持平，平均准确率比已有思维链压缩方法高 5.8 个点。</p></details>
{% endif %}
</div>
</div>

{% endif %}

{% unless page.publication_view == 'full' %}
<p class="all-publications-link"><a href="/zh/publications/" target="_self">查看全部 19 篇论文 →</a></p>
{% endunless %}
</section>
