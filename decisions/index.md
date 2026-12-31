---
layout: default
title: Articles moved
---
<section class="wrap prose">
<h1>These articles have moved</h1>
<p>Read the decisions in <a href="/work/calllens/">CallLens</a> and <a href="/work/scoring/">Scoring leads in real time</a>, or <a href="/archive/">browse all writing</a>.</p>
</section>
<script>
const targets = new Map([
  ['#ADR-001', '/work/calllens/#ADR-001'],
  ['#ADR-002', '/work/calllens/#ADR-002'],
  ['#ADR-003', '/work/scoring/#ADR-003'],
  ['#transcript-analysis-and-coaching', '/work/calllens/'],
  ['#prediction-services', '/work/scoring/']
])
location.replace(targets.get(location.hash) || '/archive/')
</script>
