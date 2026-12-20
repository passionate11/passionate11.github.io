---
permalink: /ec2-bench-protocol/
title: "EC²-Bench (EC2-Bench): One-Page Reproducible Evaluation Protocol"
seo_title: "EC²-Bench (EC2-Bench) Reproducible Evaluation Protocol"
description: "Author-reported Table 2 baselines across four edge-cloud agent collaboration modes, budget/exposure/edge-FLOPs constrained selection rules, required submission schema, 100/128 privacy denominator rules, Pass³ > 0.7 definition, and 3-tier verification levels."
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

# EC²-Bench (EC2-Bench): One-Page Reproducible Evaluation Protocol

*Pengcheng Huang · December 2026*

This page consolidates the reference numbers, metric denominators, submission metadata fields, and verification tiers for comparing edge–cloud collaboration strategies on **EC²-Bench (EC2-Bench)** (*Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution*, **ICLR 2027**, [arXiv:2610.17816v2](https://arxiv.org/html/2610.17816v2)).

[Paper (arXiv HTML)](https://arxiv.org/html/2610.17816v2) · [Table 2](https://arxiv.org/html/2610.17816v2#S5.T2) · [Project Page](https://passionate11.github.io/ec2-bench-project-page/) · [Public Runner (GitHub)](https://github.com/OpenBMB/EC2-Bench) · [Open in Colab](https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb) · [Dataset (Hugging Face)](https://huggingface.co/datasets/chengpingan/EC2-Bench) · [Interactive Explorer (HF Space)](https://huggingface.co/spaces/chengpingan/edge-cloud-agent-routing) · [Task Index](/research-data/edge-cloud-agent-tasks/)

## 1. Author-reported Table 2 baselines (4 collaboration modes)
{: #table-2-baselines }

The table below transcribes the **author-reported values** from [Table 2](https://arxiv.org/html/2610.17816v2#S5.T2) with edge model **Qwen3.5-9B** and main cloud model **GLM-5.3**. Completion, Pass³, and Exposure are percentages; Cloud Cost is in USD under the paper's pricing configuration; Edge Compute is in PFLOPs. These figures reflect the published benchmark run—not live API pricing, per-task cost, or an independent re-run.

| Collaboration mode | Completion ↑ (%) | Pass³ ↑ (%) | Cloud Cost ↓ (USD) | Edge Compute ↓ (PFLOPs) | Exposure ↓ (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Query routing | 43.60 | 17.97 | 9.33 | 162.88 | 12.59 |
| Per-step routing | 52.71 | 21.88 | 6.07 | 29.96 | 27.52 |
| Edge-controlled delegation | 52.88 | 17.19 | 3.01 | 184.98 | 16.45 |
| Edge-controlled advisory | 60.46 | 26.56 | 8.73 | 332.43 | 45.46 |

**Standalone anchors and exact ratio discipline.** Keep standalone baselines separate from the four collaborative modes:

- **Edge-only (`Qwen3.5-9B`)**: Completion `39.12%`
- **Cloud-only (`GLM-5.3`)**: Completion `82.70%`, Cloud Cost `$56.42`
- **Exact relative ratios**: Edge-controlled advisory reaches `60.46 / 82.70 ≈ 73.1%` of cloud-only completion at `$8.73 / $56.42 ≈ 15.5%` of cloud-only cloud cost. Do **not** paraphrase this as "73% success rate" (the completion score is `60.46%`) or "saves 85% total cost" (cloud API cost excludes edge compute).
- **Cost does not bound exposure**: `Per-step routing` incurs a lower cloud bill (`$6.07`) than `Query routing` (`$9.33`) yet exposes a larger share of annotated sensitive information (`27.52%` vs. `12.59%`).

## 2. Constrained strategy selection (answer key)
{: #constrained-selection }

When selecting a single strategy among the four collaborative modes above to maximize **Completion** subject to inclusive upper bounds (`≤`), break exact ties by lower Cloud Cost and then mode name:

| Constraints (inclusive `≤`) | Feasible modes | Selected mode (max Completion) |
| --- | --- | --- |
| `Cloud Cost ≤ $10`, `Exposure ≤ 20%` | Query routing, Edge-controlled delegation | **Edge-controlled delegation** (`52.88%`) |
| `Cloud Cost ≤ $10`, `Exposure ≤ 20%`, `Edge Compute ≤ 170 PFLOPs` | Query routing | **Query routing** (`43.60%`) |
| `Cloud Cost ≤ $5`, `Exposure ≤ 20%`, `Edge Compute ≤ 170 PFLOPs` | None | **No feasible solution (`None`)** |

Any reference selector or classroom rubric must allow returning **"no feasible solution" (`None`)**. Note also that switching the primary objective from `Completion` to `Pass³` can change the winner (for example, under `Cloud Cost ≤ $10` and `Exposure ≤ 20%`, `Query routing` has higher `Pass³` at `17.97%` vs. `17.19%` for `Edge-controlled delegation`).

## 3. Required submission metadata schema
{: #submission-schema }

To enable fair comparison without conflating environments, pricing tables, or judge models, any reported EC²-Bench result row should include all 16 fields:

```text
task_ids | benchmark_revision | harness+image_revision | mode |
edge+cloud_model_revision | tools+budget | judge+rubric | repeats |
completion | pass_cubed | raw,cache_read,output_tokens | price_date+usd |
edge_PFLOPs | annotated_n | exposure | failures
```

## 4. Privacy denominator (100 / 128), deduplication, and Pass³ rules
{: #denominators-and-metrics }

- **Task and privacy denominators**: EC²-Bench contains **128** executable digital-workspace tasks, of which **100** carry privacy annotations spanning **3,385** fine-grained sensitive information units. Mark the remaining 28 unannotated tasks as **`NA`** for exposure. Never treat all 128 tasks as privacy-annotated, and never confuse the `3,385` sensitive units with the task count.
- **Trajectory-level deduplication**: If the same annotated sensitive unit is disclosed across multiple turns or steps in a trajectory, count it **once**.
- **Exposure reporting**: Exposure is grounded in the per-task share of annotated units visible in the cloud trajectory. Always report the exact aggregation rule and the annotated/missing denominator (`annotated_n`).
- **Pass³ strict threshold (`> 0.7`)**: Each configuration runs **3 repeats** per task (`repeats = 3`). `Pass³` is the proportion of tasks on which **all three** runs achieve a completion score **strictly greater than `0.7`**. A score tuple such as `(0.8, 0.7, 1.0)` does **not** pass because `0.7` is not strictly greater than `0.7`.
- **Judge and accounting**: Main-table evaluations use **`GPT-5.4-mini` with reasoning enabled**. Full reproductions should verify pricing and edge FLOPs accounting against Appendix A.11 of [arXiv:2610.17816v2](https://arxiv.org/html/2610.17816v2).

## 5. Three verification tiers (do not conflate)
{: #verification-tiers }

| Tier | What is executed | What it proves (and does not prove) |
| --- | --- | --- |
| **Tier 1: Offline table recomputation** | Recompute constraint filtering and anchor ratios on the published Table 2 rows (no model calls). | Verifies selection logic and metric definitions; does not constitute a new benchmark run. |
| **Tier 2: Fixed-ID Docker spot-check** | Pin task IDs spanning both annotated and unannotated tasks with matched inputs and tool permissions; verify at least one success, one failure, and one `NA`-privacy case in Docker, disclosing random sampling or stratification rules upfront. | Verifies end-to-end harness, scoring, and missing-denominator handling. Note that a CLI `dry-run` only proves argument parsing. |
| **Tier 3: Full 3-run reproduction** | Run all 128 tasks × 3 repeats under matched configuration, explicitly documenting differences between the paper's **E2B** sandbox and the public **Docker** runner. | Supports full benchmark comparison. Single-row submissions with complete metadata are logged first; comparative rankings require at least two independent teams on the same benchmark and harness revision. |

For browsable edge-only baseline records audited in the Every Eval Ever datastore, see [`ec2-bench-edge-only`](https://huggingface.co/datasets/evaleval/EEE_datastore/viewer/ec2-bench-edge-only/sample) (3 edge-only models, 6 rows; collaborative modes are reported in Table 2 above). See also [Choosing papers for edge–cloud collaboration](/research-questions/#edge-cloud).

## 6. 30-second local quickstart (OpenClaw-free `simple_agent/`)
{: #quickstart }

To inspect trajectories, Pareto constraints, and the harness locally without installing OpenClaw or spending cloud API credits, use the **[Google Colab Pareto Quickstart](https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb)** or the pure-stdlib **`simple_agent/`** backend in [`OpenBMB/EC2-Bench`](https://github.com/OpenBMB/EC2-Bench):

```bash
git clone https://github.com/OpenBMB/EC2-Bench.git && cd EC2-Bench

# Pure-stdlib zero-cost standalone demo (or: python -m simple_agent.cli --mock ...)
pip install -e .
ec2-simple-agent --mock --mode delegation --prompt "Inspect workspace"

# Batch runner 30-second local mock (no Docker / OpenClaw required)
pip install -e ".[eval]"
python scripts/run.py delegation --backend simple --runtime local --mock --task-filter '^EC2Bench_task_28_' --repeat 1
```

For containerized runs without OpenClaw, build the slim **`Dockerfile.simple`** image and pass `DOCKER_IMAGE=ec2-bench-simple:latest` to `scripts/run.py`. As noted in Section 5, `--mock` verifies harness plumbing and output schemas locally and should never be reported as a Tier 2 or Tier 3 live benchmark run.

---

## 中文导读与复现核对要点
{: #zh-summary }

本页汇总 **EC²-Bench (EC2-Bench)**（*Empowering Edge Agents: A Systematic Analysis of Edge-Cloud Collaboration in LLM Agent Execution*，[arXiv:2610.17816v2](https://arxiv.org/html/2610.17816v2)）的同口径评测协议，便于第三方公平接入和复核：

- **表 2 基线与比例口径（Qwen3.5-9B + GLM-5.3）**：四种协作模式中，Edge-controlled advisory 的任务完成度为 `60.46%`、云费用 `$8.73`、隐私暴露 `45.46%`；对照纯端锚点 `39.12%` 与纯云锚点 `82.70%`（云费 `$56.42`），其相对纯云完成度为 `60.46 / 82.70 ≈ 73.1%`，相对纯云费用为 `8.73 / 56.42 ≈ 15.5%`。**不得简写为“73% 成功率”或“总成本节约 85%”**，且更低云费并不自动意味着更低隐私暴露（Per-step routing 云费 `$6.07` 低于 Query routing `$9.33`，但暴露率 `27.52%` 高于 `12.59%`）。
- **约束选型校验题**：在四种协作模式中最大化 Completion（含等号约束）：云费 `≤ $10` 且暴露 `≤ 20%` 选 **Edge-controlled delegation**；再加端侧计算 `≤ 170 PFLOPs` 选 **Query routing**；将云费收紧到 `≤ $5` 同时保留后两条约束则**无可行解（`None`）**。
- **分母、去重与 Pass³ 规则**：共 **128** 个可执行数字工作区任务，其中 **100** 个含隐私标注（共 **3,385** 个敏感信息单元），未标注的 28 题记为 `NA`；同一敏感单元在轨迹多步中被披露只计一次；每配置每题运行 3 次，`Pass³` 要求三次完成分**每一次均严格大于 `0.7`**（恰好 `0.7` 不通过）；主表评审模型为开启推理的 `GPT-5.4-mini`。
- **三档核验互不冒充**：① 仅离线重算原表；② 固定含/不含隐私标注任务 ID 的 Docker 实测（覆盖成功、失败与 `NA` 样例，且仅 `dry-run` 或 `--mock` 不能冒充实跑）；③ 全量 128 题 × 3 次复跑并明确说明论文 E2B 环境与公开 Docker runner 的差异。
- **30 秒免 OpenClaw 极简体验**：仓库内置纯标准库 `simple_agent/` 后端（`pip install -e . && ec2-simple-agent --mock --mode delegation --prompt "Inspect workspace"`）、本地 30 秒批跑 mock（`python scripts/run.py delegation --backend simple --runtime local --mock --task-filter '^EC2Bench_task_28_' --repeat 1`）、轻量镜像 `Dockerfile.simple`（通过环境变量 `DOCKER_IMAGE=ec2-bench-simple:latest` 指定）以及 [Google Colab 一键 Notebook](https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb)。
