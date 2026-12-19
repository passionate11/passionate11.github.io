<span class='anchor' id='quickstart'></span>

## ⚡ 30-Second Reproduction Quickstart

<p class="publication-note">Zero-GPU CPU quickstarts and 1-click Google Colab notebooks for four open-source projects—no cloud API keys or heavy external frameworks required.</p>

<div class="quickstart-grid">
  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">EC²-Bench</h3>
      <span class="quickstart-card__tag">No-OpenClaw stdlib</span>
    </div>
    <p class="quickstart-card__desc">Pure-stdlib <code>simple_agent/</code> backend (<code>ec2-simple-agent</code> / <code>python -m simple_agent.cli</code>), local batch runner mock, and slim <code>Dockerfile.simple</code> (<code>DOCKER_IMAGE=ec2-bench-simple:latest</code>).</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ec2-bench-project-page/">Project Page</a><a href="https://github.com/OpenBMB/EC2-Bench">Code</a><a href="https://colab.research.google.com/github/OpenBMB/EC2-Bench/blob/main/notebooks/EC2_Bench_Pareto_Quickstart.ipynb">Open in Colab</a><a href="/ec2-bench-protocol/">Protocol</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="Copied">Copy</button><pre class="quickstart-code"><code>git clone https://github.com/OpenBMB/EC2-Bench.git &amp;&amp; cd EC2-Bench
pip install -e . &amp;&amp; ec2-simple-agent --mock --mode delegation --prompt "Inspect workspace"
pip install -e ".[eval]" &amp;&amp; python scripts/run.py delegation --backend simple --runtime local --mock --task-filter '^EC2Bench_task_28_' --repeat 1</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">UNCODE</h3>
      <span class="quickstart-card__tag">ACL 2026 Oral · CPU</span>
    </div>
    <p class="quickstart-card__desc">30-second CPU decoding calibration demo comparing confidence-first unmasking against positional and semantic priors.</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/Uncode-project-page/">Project Page</a><a href="https://github.com/NEUIR/Uncode">Code</a><a href="https://colab.research.google.com/github/NEUIR/Uncode/blob/master/notebooks/uncode_quickstart.ipynb">Open in Colab</a><a href="/unmasking-order/">Guide</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="Copied">Copy</button><pre class="quickstart-code"><code>git clone https://github.com/NEUIR/Uncode.git &amp;&amp; cd Uncode
pip install -e . &amp;&amp; uncode-demo</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">ParamMute / CoFaithfulQA</h3>
      <span class="quickstart-card__tag">NeurIPS 2025 · Zero-GPU</span>
    </div>
    <p class="quickstart-card__desc">Zero-GPU <code>parammute-eval</code> scorer on CoFaithfulQA plus zero-vendor stock-<code>transformers</code> FFN suppression hook.</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ParamMute-project-page/">Project Page</a><a href="https://github.com/OpenBMB/ParamMute">Code</a><a href="https://colab.research.google.com/github/OpenBMB/ParamMute/blob/main/notebooks/ParamMute_CoFaithfulQA_Quickstart.ipynb">Open in Colab</a><a href="/rag-knowledge-conflicts/">Guide</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="Copied">Copy</button><pre class="quickstart-code"><code>git clone https://github.com/OpenBMB/ParamMute.git &amp;&amp; cd ParamMute
pip install --no-deps -e . &amp;&amp; parammute-eval --input data/CoConflictQA/test --oracle parametric</code></pre></div>
  </div>

  <div class="quickstart-card">
    <div class="quickstart-card__head">
      <h3 class="quickstart-card__title">ExpandR</h3>
      <span class="quickstart-card__tag">EMNLP 2025 Oral · MIT</span>
    </div>
    <p class="quickstart-card__desc">MIT-licensed 30-second CPU FAISS expand-and-retrieve demo plus 14-BEIR mean &amp; Quora counterexample audit.</p>
    <p class="quickstart-card__links"><a href="https://passionate11.github.io/ExpandR-project-page/">Project Page</a><a href="https://github.com/NEUIR/ExpandR">Code</a><a href="https://colab.research.google.com/github/NEUIR/ExpandR/blob/main/notebooks/ExpandR_Quickstart.ipynb">Open in Colab</a><a href="/papers/expandr/">14-BEIR Note</a></p>
    <div class="quickstart-code-wrap"><button type="button" class="quickstart-copy" data-copied="Copied">Copy</button><pre class="quickstart-code"><code>git clone https://github.com/NEUIR/ExpandR.git &amp;&amp; cd ExpandR
pip install faiss-cpu numpy torch tqdm &amp;&amp; pip install --no-deps -e src/beir
python examples/quickstart_expand_and_retrieve.py --mock &amp;&amp; python tests/audit_beir14_quora.py</code></pre></div>
  </div>
</div>
