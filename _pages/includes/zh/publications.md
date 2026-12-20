<span class='anchor' id='publications'></span>

{% if page.publication_view == 'full' %}
# 论文发表
{% else %}
## 代表论文
{% endif %}

{% if page.publication_view == 'full' %}
[按研究问题查找相关论文](/zh/research-questions/) · [⚡ 30 秒一键复现](#quickstart)

> 更多文章请参见我的 [Google Scholar 主页](https://scholar.google.com/citations?user=VA9mUOsAAAAJ)。注：\* 表示共同一作；† 表示通讯作者。
{% else %}
<p class="publication-note">全部论文见 <a href="https://scholar.google.com/citations?user=VA9mUOsAAAAJ">Google Scholar</a>。* 共同一作；† 通讯作者。</p>
<p class="publication-note">专题导读与数据：<a href="#quickstart">30 秒一键复现</a> · <a href="/zh/research-questions/">实验选型指南</a> · <a href="/research-data/">研究数据</a> · <a href="/ec2-bench-protocol/">EC²-Bench 协议</a> · <a href="/unmasking-order/">解掩码顺序</a> · <a href="/rag-knowledge-conflicts/">RAG 知识冲突</a> · <a href="/papers/spark/">SPARK 导读</a> · <a href="https://passionate11.github.io/ExpandR-project-page/">ExpandR 项目主页</a> · <a href="/papers/expandr/">ExpandR 导读</a> · <a href="https://passionate11.github.io/LongMab-PO-project-page/">LongMab-PO 项目主页</a> · <a href="/papers/longmab-po/">LongMab-PO 导读</a> · <a href="https://neuir.github.io/MemoryCard/">MemoryCard 项目主页</a> · <a href="/papers/memorycard/">MemoryCard 导读</a> · <a href="/papers/toolmaster/">ToolMaster</a> · <a href="/Translate-and-Revise-project-page/">TAR</a> · <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a></p>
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

<p class="paper-links"><a href="https://arxiv.org/abs/2610.17816">arXiv</a><a href="https://github.com/OpenBMB/EC2-Bench">代码</a><a href="https://passionate11.github.io/ec2-bench-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://huggingface.co/datasets/chengpingan/EC2-Bench">数据集</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/ec2-bench-protocol/">评测协议</a><a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">实验室公告</a><a href="https://huggingface.co/spaces/chengpingan/edge-cloud-agent-routing">端云路由对照</a><a href="https://arxiv.org/html/2610.17816">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2610.17816">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">系统分析端侧智能体何时求助云端，以及双方如何协作。内置免 OpenClaw 的纯标准库 <code>simple_agent/</code> 后端（<code>ec2-simple-agent --mock</code>）与轻量 <code>Dockerfile.simple</code>。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 EC²-Bench(EC2-Bench),一个面向长程大模型智能体端云协同的基准，包含 128 个可执行的数字工作区任务(其中 100 个带隐私标注),同时评测任务表现、资源用量和隐私暴露。研究发现：端云协同能在三者之间取得更好的平衡；端侧模型越强，各策略的性能差距越小，隐私差距却没有缩小；随着端侧能力提升，更优的协同方式从外部路由转向端侧主导的云端咨询。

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

<p class="paper-links"><a href="https://aclanthology.org/2026.acl-long.311/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2508.13021">arXiv</a><a href="https://github.com/NEUIR/Uncode">代码</a><a href="https://passionate11.github.io/Uncode-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/unmasking-order/">解掩码顺序导读（英文）</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/unmasking-order-in-diffusion-language-models">解码顺序对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13021">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.acl-long.311.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">无需训练的解码校准，改善掩码扩散语言模型的系统性解码偏差。支持 30 秒 CPU 一键演示（<code>pip install -e . &amp;&amp; uncode-demo</code>）。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文揭示了掩码扩散模型中基于不确定性解码的两个系统性偏差——刚性边界偏差和无意义词偏差，并提出 Uncode(arXiv 初版名为 PC-Sampler),一个通过位置轨迹先验和语义信息先验重塑解码优先级的轻量级校准框架，平均性能提升超过 7%，达到与同规模自回归模型可比的效果。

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

<p class="paper-links"><a href="https://doi.org/10.52202/085713-3356">{% if page.publication_view == 'full' %}NeurIPS{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2502.15543">arXiv</a><a href="https://github.com/OpenBMB/ParamMute">代码</a><a href="https://passionate11.github.io/ParamMute-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/rag-knowledge-conflicts/">知识冲突导读（英文）</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/rag-knowledge-conflicts">RAG 知识冲突案例</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.15543">预印本全文（HTML）</a><a href="https://proceedings.neurips.cc/paper_files/paper/2025/file/90d1e515d74686ad148b469a3cecbbaa-Bibtex-Conference.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">抑制知识关键前馈网络，提升检索增强生成的忠实性。支持零 GPU <code>parammute-eval</code> 评测与免魔改源码的标准 <code>transformers</code> FFN Hook。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 ParamMute(arXiv 初版名为 PIP-KAG),通过识别并抑制与不忠实生成相关的前馈网络（FFN），并引入知识偏好适配模块，有效引导语言模型更好地利用检索到的证据，提升检索增强生成的忠实性。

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

<p class="paper-links"><a href="https://arxiv.org/abs/2606.27786">arXiv</a><a href="https://github.com/OpenBMB/SPARK">代码</a><a href="/papers/spark/">{% if page.publication_view == 'full' %}论文导读{% else %}导读{% endif %}</a>{% if page.publication_view == 'full' %}<a href="https://neuir.github.io/2026/12/19/iclr2027-ec2-spark.html">实验室公告</a><a href="/rag-knowledge-conflicts/">知识冲突导读（英文）</a><a href="/research-data/rag-participation-policy/">训练数据</a><a href="https://arxiv.org/html/2606.27786">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2606.27786v3">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">冻结骨干 LLM，仅引入 &lt;0.01% 可训练参数的轻量参与策略逐层调制 FFN 参数知识贡献，提升忠实 RAG（MRQA 平均领先最强基线 +3.49%，MMLU 通用能力基本持平）。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 SPARK（arXiv 初版名为 SHIFT），把 RAG 中参数知识的调控建模为潜在参与策略学习：骨干 LLM 全程冻结，由仅占 0.01% 以内额外参数的轻量策略以忠实度奖励训练，在生成过程中逐层动态调节 FFN 介导的参数知识贡献，在六个 MRQA 数据集上平均领先最强基线 3.49%、在域外 ConfiQA 上持续占优，且 MMLU 通用能力基本持平。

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


<p class="paper-links"><a href="https://aclanthology.org/2025.emnlp-main.963/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2502.17057">arXiv</a><a href="https://github.com/NEUIR/ExpandR">代码</a><a href="https://passionate11.github.io/ExpandR-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/expandr/">14-BEIR 复核导读</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/query-expansion-for-dense-retrieval">查询扩展对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2502.17057">预印本全文（HTML）</a><a href="https://aclanthology.org/2025.emnlp-main.963.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">在大语言模型指导下联合优化查询扩展与稠密检索。采用 MIT 协议，支持 30 秒 CPU FAISS 演示与 14-BEIR Quora 核验。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 ExpandR，一个联合训练大语言模型和稠密检索器的统一框架，通过让 LLM 生成丰富的查询扩展，并同时优化扩展生成和检索排序性能，在检索基准上比强基线提升超 5%。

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

<p class="paper-links"><a href="https://aclanthology.org/2026.acl-long.161/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2508.13993v2">arXiv v2</a><a href="https://github.com/NEUIR/LongMab-PO">代码</a><a href="https://passionate11.github.io/LongMab-PO-project-page/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/longmab-po/">UCB 消融导读</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/long-context-preference-optimization">长上下文采样对照</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2508.13993">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.acl-long.161.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">以多臂老虎机 UCB 策略采样长上下文偏好数据。采用 MIT 协议，支持 30 秒 CPU 演示（<code>pip install -e . &amp;&amp; longmab-demo</code>）。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 LongMab，将长上下文分块视为多臂老虎机的臂，通过 UCB 引导的采样策略渐进识别最具信息量的分块组合，生成高质量多样化响应并构建偏好对用于 DPO 训练，在 Llama 和 Qwen 上平均提升超 4%。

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

<p class="paper-links"><a href="https://aclanthology.org/2026.emnlp-main.553/">{% if page.publication_view == 'full' %}ACL Anthology{% else %}论文{% endif %}</a><a href="https://arxiv.org/abs/2606.05917">arXiv</a><a href="https://github.com/NEUIR/MemoryCard">代码</a><a href="https://neuir.github.io/MemoryCard/">{% if page.publication_view == 'full' %}项目主页{% else %}项目{% endif %}</a><a href="https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb">Colab</a>{% if page.publication_view == 'full' %}<a href="/papers/memorycard/">论文导读</a><a href="https://aclanthology.org/2026.emnlp-main.553.mp4">演讲视频</a><a href="https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression">长视频记忆对照</a><a href="https://arxiv.org/html/2606.05917">预印本全文（HTML）</a><a href="https://aclanthology.org/2026.emnlp-main.553.bib">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<p class="paper-takeaway">无需训练、问题无关的长视频记忆压缩框架（+3.3% 视觉 Token 覆盖 5.5× 事件卡片，在线问答提速 4.5×）。MIT 协议开源，支持 30 秒 CPU 演示（<code>pip install -e . &amp;&amp; memorycard-demo</code>）。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 MemoryCard，对长视频及其对齐语音字幕一次性进行问题无关“自读”，按话题/事件切分为语义单元并将主题、时间区间与严格中点对齐语音渲染进关键帧顶部标题条形成统一多模态记忆卡片；在线问答时按 4H+8M+32L（+3.3% 视觉 Token）检索 44 张卡片并恢复时序，在 Video-MME（最高 67.2）、MLVU（最高 69.4，相对提升 +21.8%）和 LongVideoBench（最高 62.0）上稳定提升冻结多模态模型，同时实现 4.5× 在线问答加速（8.75s vs. 39.7s）。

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
<p class="paper-takeaway">通过上下文语义锚点实现高效的上下文压缩。</p>
{% endif %}

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出语义锚点压缩（SAC），一种无需自编码训练的上下文压缩方法，通过直接选择并聚合信息到上下文"锚点词"中，实现高效的大语言模型上下文压缩。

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

<p class="paper-links"><a href="https://arxiv.org/abs/2601.12762">arXiv</a><a href="https://github.com/NEUIR/ToolMaster">代码</a>{% if page.publication_view == 'full' %}<a href="/papers/toolmaster/">项目页</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/llm-tool-use-generalization">工具泛化案例</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2601.12762">预印本全文（HTML）</a><a href="https://arxiv.org/bibtex/2601.12762">BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文提出 ToolMaster，通过将被动模仿专家轨迹转变为主动试错执行的范式，使大语言模型在与环境的直接交互中学习探索和自我纠正，从而掌握复杂工具使用。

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
<summary>展开摘要</summary>

- 本文发现现有长上下文模型的记忆能力评估方法（如困惑度、"大海捞针"任务）不够可靠，提出遗忘曲线——一种基于拷贝准确率与语言模型准确率对比的无提示鲁棒指标，更忠实地衡量模型对长上下文的记忆能力。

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
<summary>展开摘要</summary>

- 本文发现现有 LLM 上下文压缩方法（如 ICAE）在压缩词的位置编码布局上存在缺陷，提出将位置标识符均匀分布并引入专注记忆的"压缩损失"，将压缩比从 4 倍提升至约 15 倍，同时保持重建和下游任务性能。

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
<summary>展开摘要</summary>

- 本文从智能体视角对检索增强生成进行了全面综述，将知识密集型智能体分为知识获取和知识利用两类角色，并指出多智能体 RAG 系统联合优化的未来方向。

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
<summary>展开摘要</summary>

- 本文发现 RAG 系统常因关键证据隐含、分散或被噪声掩盖而未能充分利用检索文档，ClueAnchor 通过提取关键线索、在不同知识配置下生成多条推理路径，再通过基于奖励的偏好优化选择最优路径，显著提升推理完整性和鲁棒性。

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

<p class="paper-links"><a href="https://aclanthology.org/2026.findings-acl.404/">ACL Anthology</a><a href="https://arxiv.org/abs/2601.07894">arXiv</a><a href="https://github.com/NEUIR/Attention-Floating">代码</a></p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文研究了掩码扩散模型的内部注意力行为，发现了独特的"注意力漂浮"机制——注意力锚点在层和去噪步之间动态漂移，为其优于自回归模型的上下文学习能力提供了机理层面的解释。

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
<summary>展开摘要</summary>

- 本文提出因果自回归扩散模型（CARD），通过严格的因果注意力掩码和动态解码机制，将自回归模型的训练效率与扩散模型的高吞吐并行推理统一在一个框架中。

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

<p class="paper-links"><a href="https://arxiv.org/abs/2407.13164">arXiv</a><a href="https://aclanthology.org/2024.ccl-1.82/">CCL 2024</a><a href="https://passionate11.github.io/Translate-and-Revise-project-page/">项目主页</a>{% if page.publication_view == "full" %}<a href="https://huggingface.co/spaces/chengpingan/terminology-constrained-translation">试用术语检查</a>{% endif %}{% if page.publication_view == "full" %}<a href="https://arxiv.org/html/2407.13164">预印本全文（HTML）</a><a href="https://api.crossref.org/works/10.1007/978-981-97-8367-0_8/transform/application/x-bibtex">Springer 版 BibTeX</a>{% endif %}</p>

{% if page.publication_view == 'full' %}
<details class="paper-abstract" markdown="1">
<summary>展开摘要</summary>

- 本文发现大语言模型在约束翻译中常忽略或违反指定的词汇或结构约束，提出 Translate-and-Revise，通过添加修订过程让模型识别未满足的约束并修正输出，约束翻译准确率提升约 15%，超越神经机器翻译基线。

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
<summary>展开摘要</summary>

- 本文提出 RLAIF-SPA，通过基于 AI 反馈的强化学习优化语义准确性和细粒度韵律对齐，提升大语言模型语音合成的情感表现力和韵律自然度。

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
<summary>展开摘要</summary>

- 本文提出 MemoSight,用统一的特殊 token 设计和针对性的位置布局，把上下文压缩(记忆 token)和多 token 预测(前瞻 token)结合在一个框架中；在四个推理基准上 KV 缓存最多减少 66%,推理速度提升 56%,平均准确率下降不到 3%。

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
<summary>展开摘要</summary>

- 本文提出 HybridThinker,在把思维链步骤压缩为记忆 token 的同时临时保留原始步骤以提供细粒度信息，并用混合注意力训练方案遮蔽部分步骤，迫使模型通过记忆 token 完成压缩与检索；在 4 个推理基准上与不压缩的基线持平，平均准确率比已有思维链压缩方法高 5.8 个点。

</details>
{% endif %}

</div>
</div>

{% endif %}

{% unless page.publication_view == 'full' %}
<p class="all-publications-link"><a href="/zh/publications/" target="_self">查看全部 19 篇论文 →</a></p>
{% endunless %}
