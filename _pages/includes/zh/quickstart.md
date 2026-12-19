<span class='anchor' id='quickstart'></span>

## ⚡ 30 秒一键复现

<p class="publication-note">以下四个开源仓库均提供零 GPU CPU 快速演示与 Google Colab 一键运行入口，无需云端 API Key 或复杂外部框架即可 30 秒内跑通核心流程。</p>

<div class="quickstart-grid">
  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">EC²-Bench</h3>
      <span class="quickstart-card__tag">免 OpenClaw 纯标准库</span>
    </div>
    <p class="quickstart-card__desc">内置纯标准库 <code>simple_agent/</code> 后端（<code>ec2-simple-agent</code> / <code>python -m simple_agent.cli</code>）、本地批跑 mock 与轻量镜像 <code>Dockerfile.simple</code>（<code>DOCKER_IMAGE=ec2-bench-simple:latest</code>）。</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ec2-bench-project-page/">项目主页</a><a href="https://github.com/OpenBMB/EC2-Bench">代码</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab 一键运行</a><a href="/ec2-bench-protocol/">评测协议</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="已复制">复制</button><pre class="quickstart-code"><code>git clone https://github.com/OpenBMB/EC2-Bench.git &amp;&amp; cd EC2-Bench
pip install -e . &amp;&amp; ec2-simple-agent --mock --mode delegation --prompt "Inspect workspace"
pip install -e ".[eval]" &amp;&amp; python scripts/run.py delegation --backend simple --runtime local --mock --task-filter '^EC2Bench_task_28_' --repeat 1</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">UNCODE</h3>
      <span class="quickstart-card__tag">ACL 2026 Oral · CPU</span>
    </div>
    <p class="quickstart-card__desc">30 秒 CPU 解码校准演示，直观对比置信度优先解掩码与位置/语义先验校准轨迹。</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/Uncode-project-page/">项目主页</a><a href="https://github.com/NEUIR/Uncode">代码</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab 一键运行</a><a href="/unmasking-order/">导读</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="已复制">复制</button><pre class="quickstart-code"><code>git clone https://github.com/NEUIR/Uncode.git &amp;&amp; cd Uncode
pip install -e . &amp;&amp; uncode-demo</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">ParamMute / CoFaithfulQA</h3>
      <span class="quickstart-card__tag">NeurIPS 2025 · 零 GPU</span>
    </div>
    <p class="quickstart-card__desc">零 GPU <code>parammute-eval</code> 忠实度评测脚本，配合免魔改源码的标准 <code>transformers</code> FFN Hook。</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ParamMute-project-page/">项目主页</a><a href="https://github.com/OpenBMB/ParamMute">代码</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab 一键运行</a><a href="/rag-knowledge-conflicts/">导读</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="已复制">复制</button><pre class="quickstart-code"><code>git clone https://github.com/OpenBMB/ParamMute.git &amp;&amp; cd ParamMute
pip install --no-deps -e . &amp;&amp; parammute-eval --input data/CoConflictQA/test --oracle parametric</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">ExpandR</h3>
      <span class="quickstart-card__tag">EMNLP 2025 Oral · MIT</span>
    </div>
    <p class="quickstart-card__desc">MIT 协议开源，内置 30 秒 CPU FAISS 扩展检索演示与 14-BEIR 均值及 Quora 反例核验脚本。</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ExpandR-project-page/">项目主页</a><a href="https://github.com/NEUIR/ExpandR">代码</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab 一键运行</a><a href="/papers/expandr/">14-BEIR 导读</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="已复制">复制</button><pre class="quickstart-code"><code>git clone https://github.com/NEUIR/ExpandR.git &amp;&amp; cd ExpandR
pip install faiss-cpu numpy torch tqdm &amp;&amp; pip install --no-deps -e src/beir
python examples/quickstart_expand_and_retrieve.py --mock &amp;&amp; python tests/audit_beir14_quora.py</code></pre></div>
  </div>
</div>
