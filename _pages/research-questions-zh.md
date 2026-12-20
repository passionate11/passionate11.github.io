---
permalink: /zh/research-questions/
title: "大模型实验怎么选对照、找相关论文"
description: "从检索漏召回、RAG 答错、长文档问答、长视频问答、陌生工具调用、端云协作、术语翻译和扩散解码八类问题出发，选择对照实验和可引用的原始研究。"
schema_type: "Article"
microdata_type: "Article"
og_type: "article"
lang: "zh-CN"
locale: "zh_CN"
lang_key: "zh"
nav_locale: "zh_cn"
translation_slug: "research-questions/"
author_profile: false
reading_page: true
---

# 大模型实验怎么选对照、找相关论文

*黄鹏程 · [English](/research-questions/)*

同样是模型答错，文档没召回、证据已进提示但被忽略、证据本身有错，需要三种不同的实验。下面按实际遇到的问题列出对照方法和原始论文。我参与了其中 ExpandR、ParamMute、SPARK、LongMab-PO、MemoryCard、ToolMaster、EC²-Bench、Translate-and-Revise 和 UNCODE 的研究。

[查看这九篇论文的训练数据、评测任务和结果表](/research-data/)。

## 用户只输入几个词，语义检索漏掉了正确文档
{: #search }

例如用户搜「退款期限」，文档写的是「收货后三十天内可退货」。先看原始检索结果里有没有目标段落，再固定语料、相关性标注和返回条数，对比直接检索与扩写后检索。扩写也可能引入用户没说过的商品名，把结果带偏。

如果检索器已经固定，可以用 Query2doc 作对照，让大模型写一段与查询有关的伪文档。若允许训练稠密检索器，ExpandR 研究的是另一种设置：利用相关文档的排序反馈训练扩写模型，同时让检索器适应扩写后的查询。论文的消融实验分别检查了两边训练的作用。[Query2doc](https://aclanthology.org/2023.emnlp-main.585/) · [ExpandR 第 5.2 节](https://arxiv.org/html/2502.17057#S5.SS2)

如果系统已经返回一批文档，CSQE 会利用这些文档引导查询扩写。把它和只看原始查询的扩写作对照，可以检验第一轮检索到底提供了多少有用信息。[CSQE 论文](https://aclanthology.org/2024.eacl-short.34/)

如果想比较排序信号怎样传给查询扩写模型，DEPT 在 Qwen3 和 LLaMA-3.2 上都评测了 ExpandR，并交代了生成器与编码器的配置。[ExpandR 项目主页](https://passionate11.github.io/ExpandR-project-page/) · [训练目标与对照实验](/papers/expandr/#retrieval-feedback)

公开数据分为[训练查询扩写的偏好对](/research-data/query-expansion-preferences/)和[训练检索器的正负样本](/research-data/dense-retriever-training/)。

[下载本节 5 篇参考文献（BibTeX）](/assets/bibliographies/query-expansion.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/query-expansion-and-faithfulness-in-rag-6b01281f23ae3179f1563119)

## RAG 已经检索到证据，模型为什么还答错
{: #grounding }

保存模型闭卷时的答案、真正放进提示的段落，以及读完段落后的答案。以博物馆调整闭馆时间为例，旧记忆与新公告冲突时，采用新时间是对的。若时间是公告里的一处笔误，同样的行为就会把正确答案改错。把两类样本分开统计，才能解释「更相信检索」究竟改善了什么。

ParamMute 提出的 CoFaithfulQA 从原始问答数据里找出「真实段落正确、模型稳定地答成另一个答案」的样本。ClashEval 则主动改动段落内容，观察模型会不会跟着犯错。ParamMute 研究了抑制与参数记忆相关的前馈网络对回答的影响；SPARK（ICLR 2027）则在冻结骨干模型的前提下，训练不足 0.01% 额外参数的轻量参与策略逐层调节 FFN 参数知识贡献。[ParamMute 与 CoFaithfulQA](https://arxiv.org/html/2502.15543v4#S4) · [SPARK（ICLR 2027）](/papers/spark/) · [ClashEval](https://proceedings.neurips.cc/paper_files/paper/2024/hash/3aa291abc426d7a29fb08418c1244177-Abstract-Datasets_and_Benchmarks_Track.html)

[CoFaithfulQA 数据页](/research-data/cofaithfulqa/)列出了六份原始文件，以及换模型时如何重新判断知识冲突。训练数据另见 [ParamMute 样本](/research-data/rag-adaptation-training/)与 [SPARK 参与策略数据](/research-data/rag-participation-policy/)。

[下载本节 4 篇参考文献（BibTeX）](/assets/bibliographies/rag-knowledge-conflicts.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/query-expansion-and-faithfulness-in-rag-6b01281f23ae3179f1563119)

## 长文档能放进去，模型却用不上关键段落
{: #long-documents }

保留同一个问题，把有答案的段落移到开头、中间和结尾，分别记录正确率。如果要从评测走到训练，还要决定偏好数据从哪来：长文档相同，怎样得到质量确实有差异的两个候选回答？

LongReward 研究怎样用模型反馈给候选回答打分。LongMab-PO 研究候选从哪里来：在生成回答时抽取不同文档片段，根据得到的奖励调整下一轮的抽样，再用这些回答构造偏好对。若讨论的是偏好数据质量，两种方案应在相同的候选生成预算下比较。[LongReward](https://aclanthology.org/2025.acl-long.187/) · [LongMab-PO 的方法和消融](https://aclanthology.org/2026.acl-long.161/)

LongAlign 可以作长指令监督微调的基线。LongPO 则从同一任务的短上下文和长上下文回答构造偏好。比较训练方法时，可以分别考察监督信号来自指令示例、回答间的偏好，还是文档片段的采样。[LongAlign](https://aclanthology.org/2024.findings-emnlp.74/) · [LongPO](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1332893b662f655660c9abdf793230cf-Abstract-Conference.html)

可下载并对照 [Llama 和 Qwen 的长文档偏好对与验证结果](/research-data/long-document-preference-pairs/)，或查阅 [LongMab-PO 项目主页](https://passionate11.github.io/LongMab-PO-project-page/)与 [MuSiQue UCB 消融说明](/papers/longmab-po/#ucb-ablation)。

[下载本节 5 篇参考文献（BibTeX）](/assets/bibliographies/long-context-training.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/long-context-evaluation-and-preference-training-6b012827d9f89cf858898e78)

## 稀疏抽帧在长视频问答中漏掉语音与跨事件线索
{: #long-video-qa }

当冻结多模态模型在长达几十分钟的视频上答错时，先检查关键线索来自画面细节、语音叙述还是跨时间段事件关联。公平对照需要固定问答模型与相近视觉 Token 预算，核对检索后是否恢复原始时间顺序，并把一次性离线建库耗时与在线单题延迟分开统计。

MemoryCard 对每段长视频一次性执行问题无关自读，将话题摘要、时间区间与严格中点对齐的语音内容渲染到 `120 px` 关键帧顶部标题条中形成统一多模态记忆卡，在线问答时按 `4H+8M+32L`（相比 8 帧高分辨率基线仅增加 `+3.3%` 视觉 Token）检索 44 张卡片并恢复时序。建议在 Video-MME、MLVU 与 LongVideoBench 上对照均匀 8 帧、原始帧检索、原始帧检索+原始 ASR 文本以及按检索分数排序等设置。[MemoryCard 项目主页](https://neuir.github.io/MemoryCard/) · [MemoryCard 论文导读与延迟盈亏平衡分析](/papers/memorycard/) · [EMNLP 2026 论文页面](https://aclanthology.org/2026.emnlp-main.553/)

可查阅 [MemoryCard 验证结果、消融与耗时数据表](/research-data/long-video-qa-memory-compression-results/)，或体验 [长视频记忆对照交互空间（HF Space）](https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression)。

[下载本节 4 篇参考文献（BibTeX）](/assets/bibliographies/long-video-qa.bib)

## 工具调用格式对了，换一个 API 就不会用
{: #tool-use }

可以留出一组训练时没见过的工具，检查它们的说明与训练工具有多相似，然后按任务是否完成计分。一次函数调用能通过参数校验，也可能填错参数。固定交互次数，再比较允许先试用一次和直接执行，才能判断试用是否值得这一次调用。

ToolLLM 从指令和成功的 API 调用轨迹构造训练数据。ToolMaster 研究如何让模型试用工具、根据环境反馈纠错并完成任务。需要多次调用的测试可看 ToolHop；ToolMaster 论文还把熟悉和陌生工具分开报告。[ToolLLM](https://arxiv.org/abs/2307.16789) · [ToolMaster 表 2](https://arxiv.org/html/2601.12762#S5.T2) · [ToolHop](https://aclanthology.org/2025.acl-long.150/)

ToolAlpaca 用模拟的工具交互生成训练样本。比较两种训练数据时，值得标明哪些调用结果来自模拟，哪些来自实际执行环境的反馈。[ToolAlpaca 论文](https://arxiv.org/abs/2306.05301)

[ToolMaster 的监督微调文件](/research-data/tool-trialing-trajectories/)包含 1,444 条查询记录，以及对应的工具说明和交互。

[下载本节 4 篇参考文献（BibTeX）](/assets/bibliographies/llm-tool-use.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/tool-use-and-model-routing-for-llm-agents-6b0128231ddb96b53fe17b17)

## 端侧小模型什么时候该求助云端大模型
{: #edge-cloud }

把一个请求整段交给大模型，与端侧助手处理表格时只把一个困难步骤交给云端，成本和暴露的数据都可能不同。比较时保留完整任务轨迹，记录完成度、云端开销、哪些敏感信息进入了云端上下文。只数调用次数看不到每次发出了什么。

RouteLLM 可以作为整条请求路由的参照。EC²-Bench（ICLR 2027）在 128 个可执行任务上比较不同路由、委托和咨询策略，其中 100 个任务带隐私标注。这里的暴露指标衡量云端能看到的信息；要比较手机上的实际等待时间，还需要真机测量。[RouteLLM](https://arxiv.org/abs/2406.18665) · [EC²-Bench 实验](https://arxiv.org/html/2610.17816v2)

[EC²-Bench 数据页](/research-data/edge-cloud-agent-tasks/)给出了 128 项任务的索引、可执行工作区和隐私标注的覆盖范围，[一页可复现评测协议](/ec2-bench-protocol/)汇总了表 2 基线、约束选型校验题、100/128 隐私分母、Pass³ > 0.7 判据与三档核验口径。

[下载本节 3 篇参考文献（BibTeX）](/assets/bibliographies/llm-routing.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/tool-use-and-model-routing-for-llm-agents-6b0128231ddb96b53fe17b17)

## 给了术语表，译文还是把专业词换成近义词
{: #translation }

先看看术语对是否匹配原文并进入提示，再看看译文是不是用了合乎语法的词形变化。例如把 “Save the draft” 译成法语，术语表要求 *draft → brouillon*，而初稿写成 “Enregistrez le document”。这时应指出「草稿」与「文档」的差别，让模型带着原句、初稿和漏掉的术语修订，再复查整句。

WMT 的术语研究比较了约束解码和术语提示。Translate-and-Revise 在初稿生成后识别未满足的约束并反馈给模型。评测时一起报告术语满足率和译文质量，才看得出修订有没有引入新的问题。[WMT 术语研究](https://aclanthology.org/2023.wmt-1.80/) · [Translate-and-Revise 实验](https://arxiv.org/html/2407.13164)

可以在两个相同的英德测试集上比较[八种设置的 BLEU 和约束完成率](/research-data/lexically-constrained-translation-scores/)。

[下载本节 4 篇参考文献（BibTeX）](/assets/bibliographies/terminology-constrained-translation.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/terminology-constrained-machine-translation-6b0128299b5e79f5fafdb234)

## 同一个扩散语言模型，换个解码器，推理正确率就变了
{: #diffusion }

固定模型、生成长度和前向计算预算，再记录每一步最先解除掩码的是哪些位置，最后核对答案。这样才能区分效果来自额外计算，还是来自生成顺序。

LLaDA 提供掩码扩散语言模型及其采样基线。UNCODE 分析基于置信度的选择为何偏爱某些位置和容易预测的词，并在同一模型上评估无需重新训练的校准方法。如果关心不同策略从哪一步开始产生差异，可以直接看论文里的生成轨迹。[LLaDA](https://arxiv.org/abs/2502.09992) · [UNCODE 解码偏差分析](https://arxiv.org/html/2508.13021v4#S3)

[七个基准上的解码器对比表](/research-data/masked-diffusion-decoder-scores/)可按骨干模型筛选，再逐项比较各采样器。

[下载本节 3 篇参考文献（BibTeX）](/assets/bibliographies/diffusion-language-model-decoding.bib) · [带阅读说明的文献清单](https://huggingface.co/collections/chengpingan/decoding-strategies-for-diffusion-language-models-6b01282deef963f2d0bb3c58)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://passionate11.github.io/zh/research-questions/",
  "inLanguage": "zh-CN",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "用户只输入几个词，语义检索漏掉了正确文档时怎么设计对照实验？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "先检查原始检索结果里是否包含目标段落，再固定语料、相关性标注和返回条数，对比直接检索与扩写后检索。检索器固定时可用 Query2doc 作对照；已有首轮召回文档时可用 CSQE 引导扩写；允许联合训练稠密检索器与扩写模型时可对照 ExpandR（第 5.2 节消融分别检验两边训练作用，DEPT 亦在 Qwen3 和 LLaMA-3.2 上评测了 ExpandR）。"
      }
    },
    {
      "@type": "Question",
      "name": "RAG 已经检索到证据，模型为什么还答错？应该如何评测？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "同时保存模型闭卷答案、实际放入提示的段落以及读完段落后的答案，并将「准确证据更新旧记忆」与「段落含错误导致改错」分开统计。ParamMute 提出的 CoFaithfulQA（六份公开问答数据源）筛出真实段落正确但模型稳定闭卷答错的自然知识冲突，ClashEval 则主动改动段落内容；ParamMute 研究了抑制知识关键前馈网络对上下文忠实度的影响，SPARK（ICLR 2027）则在冻结骨干模型的前提下以不足 0.01% 参数的轻量参与策略逐层调节 FFN 贡献。"
      }
    },
    {
      "@type": "Question",
      "name": "长文档能放进去，模型却用不上关键段落时如何评测并构造偏好数据？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "固定同一问题，将含答案段落移至文档开头、中间和结尾分别记录准确率。在相同候选生成预算下，可将 LongReward（模型反馈打分）与 LongMab-PO（将文档片段作为多臂老虎机臂采样、按奖励更新采样并构造偏好对）对照，并结合 LongAlign（长指令监督微调）和 LongPO（短/长上下文回答偏好）考察训练信号来源。"
      }
    },
    {
      "@type": "Question",
      "name": "工具调用格式对了，换一个 API 就不会用时如何评测与训练？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "留出训练未见工具，检查说明相似度并按任务是否完成计分；固定交互步数，对比允许先试用一次与直接执行。对照 ToolLLM（指令与成功调用轨迹）和 ToolAlpaca（模拟工具交互）时，应标明反馈来自模拟还是真实执行环境；ToolMaster 研究通过环境反馈试用工具与纠错（公开 1,444 条监督微调查询记录，表 2 区分熟悉与陌生工具子集，并结合 ToolHop 多步评测）。"
      }
    },
    {
      "@type": "Question",
      "name": "端侧小模型什么时候该求助云端大模型？如何评测端云协作策略？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "在同等任务难度下记录完整轨迹的完成度、云端开销和进入云端上下文的敏感信息，而非仅统计调用次数。RouteLLM 可作整条请求路由参照；EC²-Bench（ICLR 2027）在 128 个可执行任务（其中 100 个带隐私标注）上系统比较查询路由、单步路由、端侧委托与端侧咨询策略，并在一页可复现评测协议中汇总表 2 基线、100/128 隐私分母、Pass³ > 0.7 判据与三档核验口径。"
      }
    },
    {
      "@type": "Question",
      "name": "给了术语表，译文还是把专业词换成近义词时如何处理与评测？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "先确认术语对匹配原文并进入提示，再核查合乎语法的词形变化，并同时报告术语满足率与译文质量。除 WMT 术语研究中的约束解码与术语提示外，Translate-and-Revise 在初稿后识别未满足约束并反馈修订，可在两个英德测试集上对照八种设置的 BLEU 与约束完成率。"
      }
    },
    {
      "@type": "Question",
      "name": "同一个扩散语言模型，换个解码器推理正确率就变了，怎么设计对照实验？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "固定模型检查点、生成长度和前向计算预算，记录每步最先解除掩码的位置与最终答案正误，从而区分生成顺序与计算量差异。可以 LLaDA 为掩码扩散基线，结合 UNCODE 对置信度解码偏差的分析及无需重训的校准方法，在七个基准上按同一骨干模型对比各采样器。"
      }
    },
    {
      "@type": "Question",
      "name": "稀疏抽帧在长视频问答中漏掉语音与跨事件线索时怎么设计对照实验？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "固定冻结多模态问答模型与相近视觉 Token 预算，比较恢复时间顺序与按检索分数排序，并将一次性离线建库耗时与在线单题延迟分开统计。MemoryCard（EMNLP 2026 Main）对视频与对齐语音一次性自读并渲染 120 px 多模态标题条记忆卡，在线按 4H+8M+32L（+3.3% 视觉 Token）时序检索 44 张卡片，在 Video-MME、MLVU 与 LongVideoBench 上稳定提升 Qwen2-VL-7B、Qwen3-VL-8B 和 MiniCPM-V-4.5，同时将在线单题延迟从 39.7 秒降至 8.75 秒（相对 263.1 秒离线建库约 9 题摊平）。"
      }
    }
  ]
}
</script>
