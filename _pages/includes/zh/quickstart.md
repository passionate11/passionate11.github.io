<section class="home-section" aria-labelledby="quickstart">
  <h2 id="quickstart" class="section-title" tabindex="-1">30 秒一键复现</h2>
  <p class="section-lead">以下六个开源仓库均提供零 GPU CPU 快速演示与 Google Colab 一键运行入口，无需云端 API Key 或复杂外部框架即可 30 秒内跑通核心流程。</p>

  <div class="quickstart-grid">
    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">EC²-Bench</h3>
        <span class="quickstart-card__tag">ICLR 2027 · 免 OpenClaw</span>
      </div>
      <p class="quickstart-card__desc">内置纯标准库 <code>simple_agent/</code> 后端（<code>ec2-simple-agent</code> / <code>python -m simple_agent.cli</code>）、本地批跑 mock 与轻量镜像 <code>Dockerfile.simple</code>（<code>DOCKER_IMAGE=ec2-bench-simple:latest</code>）。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Colab 一键运行</a><a href="https://passionate11.github.io/ec2-bench-project-page/">项目主页</a><a href="https://github.com/OpenBMB/EC2-Bench">代码</a><a href="/ec2-bench-protocol/" target="_self">评测协议</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="EC²-Bench 快速复现命令"><code>git clone https://github.com/OpenBMB/EC2-Bench.git &amp;&amp; cd EC2-Bench
pip install -e . &amp;&amp; ec2-simple-agent --mock --mode delegation --prompt "Inspect workspace"
pip install -e ".[eval]" &amp;&amp; python scripts/run.py delegation --backend simple --runtime local --mock --task-filter '^EC2Bench_task_28_' --repeat 1</code></pre>
      </div>
    </div>

    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">UNCODE</h3>
        <span class="quickstart-card__tag">ACL 2026 Oral · CPU</span>
      </div>
      <p class="quickstart-card__desc">30 秒 CPU 解码校准演示，直观对比置信度优先解掩码与位置/语义先验校准轨迹。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Colab 一键运行</a><a href="https://passionate11.github.io/Uncode-project-page/">项目主页</a><a href="https://github.com/NEUIR/Uncode">代码</a><a href="/unmasking-order/" target="_self">导读</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="UNCODE 快速复现命令"><code>git clone https://github.com/NEUIR/Uncode.git &amp;&amp; cd Uncode
pip install -e . &amp;&amp; uncode-demo</code></pre>
      </div>
    </div>

    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">ParamMute / CoFaithfulQA</h3>
        <span class="quickstart-card__tag">NeurIPS 2025 · 零 GPU</span>
      </div>
      <p class="quickstart-card__desc">零 GPU <code>parammute-eval</code> 忠实度评测脚本，配合免魔改源码的标准 <code>transformers</code> FFN Hook。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Colab 一键运行</a><a href="https://passionate11.github.io/ParamMute-project-page/">项目主页</a><a href="https://github.com/OpenBMB/ParamMute">代码</a><a href="/rag-knowledge-conflicts/" target="_self">导读</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="ParamMute 快速复现命令"><code>git clone https://github.com/OpenBMB/ParamMute.git &amp;&amp; cd ParamMute
pip install --no-deps -e . &amp;&amp; parammute-eval --input data/CoConflictQA/test --oracle parametric</code></pre>
      </div>
    </div>

    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">ExpandR</h3>
        <span class="quickstart-card__tag">EMNLP 2025 Oral · MIT</span>
      </div>
      <p class="quickstart-card__desc">MIT 协议开源，内置 30 秒 CPU FAISS 扩展检索演示与 14-BEIR 均值及 Quora 反例核验脚本。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Colab 一键运行</a><a href="https://passionate11.github.io/ExpandR-project-page/">项目主页</a><a href="https://github.com/NEUIR/ExpandR">代码</a><a href="/papers/expandr/" target="_self">14-BEIR 导读</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="ExpandR 快速复现命令"><code>git clone https://github.com/NEUIR/ExpandR.git &amp;&amp; cd ExpandR
pip install faiss-cpu numpy torch tqdm &amp;&amp; pip install --no-deps -e src/beir
python examples/quickstart_expand_and_retrieve.py --mock &amp;&amp; python tests/audit_beir14_quora.py</code></pre>
      </div>
    </div>

    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">LongMab-PO</h3>
        <span class="quickstart-card__tag">ACL 2026 Oral · MIT</span>
      </div>
      <p class="quickstart-card__desc">零 GPU CPU 多臂老虎机 UCB 分块采样演示，对比探针初始化 LongMab 与 <code>w/o Init.</code>、<code>w/o UCB</code> 基线并输出 DPO 偏好对。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/NEUIR/LongMab-PO/blob/main/notebooks/LongMab_PO_Quickstart.ipynb">Colab 一键运行</a><a href="https://passionate11.github.io/LongMab-PO-project-page/">项目主页</a><a href="https://github.com/NEUIR/LongMab-PO">代码</a><a href="/papers/longmab-po/" target="_self">导读</a><a href="https://huggingface.co/spaces/chengpingan/long-context-preference-optimization">HF Space</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="LongMab-PO 快速复现命令"><code>git clone https://github.com/NEUIR/LongMab-PO.git &amp;&amp; cd LongMab-PO
pip install -e . &amp;&amp; longmab-demo</code></pre>
      </div>
    </div>

    <div class="quickstart-card">
      <div class="quickstart-card__head">
        <h3 class="quickstart-card__title">MemoryCard</h3>
        <span class="quickstart-card__tag">EMNLP 2026 Main · MIT</span>
      </div>
      <p class="quickstart-card__desc">纯 CPU（<code>pillow</code> + <code>numpy</code>）长视频记忆卡流水线演示，涵盖严格中点语音对齐、<code>120 px</code> 多模态卡片渲染与 <code>4H+8M+32L</code> 时序检索。</p>
      <p class="quickstart-card__links"><a class="primary-action" href="https://colab.research.google.com/github/NEUIR/MemoryCard/blob/main/notebooks/MemoryCard_Quickstart.ipynb">Colab 一键运行</a><a href="https://neuir.github.io/MemoryCard/">项目主页</a><a href="https://github.com/NEUIR/MemoryCard">代码</a><a href="/papers/memorycard/" target="_self">导读</a><a href="https://huggingface.co/spaces/chengpingan/long-video-qa-memory-compression">HF Space</a></p>
      <div class="quickstart-code-wrap">
        <div class="quickstart-code-bar">
          <span class="quickstart-code-label">终端</span>
          <button type="button" class="quickstart-copy" data-copied="已复制" data-failed="请手动复制">复制</button>
          <span class="sr-only" role="status" aria-live="polite"></span>
        </div>
        <pre class="quickstart-code" tabindex="0" aria-label="MemoryCard 快速复现命令"><code>git clone https://github.com/NEUIR/MemoryCard.git &amp;&amp; cd MemoryCard
pip install -e . &amp;&amp; memorycard-demo</code></pre>
      </div>
    </div>
  </div>
</section>
