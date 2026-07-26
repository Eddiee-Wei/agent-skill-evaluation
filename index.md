---
layout: default
title: Home
page_class: home
description: 如何证明一个 Agent Skill 真正、稳定且值得成本地改善了 Agent。
---

<section class="hero">
  <span class="eyebrow" data-i18n data-en="AGENT SKILL EVALUATION · OPEN RESEARCH NOTES" data-zh="AGENT SKILL EVALUATION · 开放研究笔记">AGENT SKILL EVALUATION · 开放研究笔记</span>
  <h1>
    <span data-lang="en">From “It Seems Useful”<br>to Measurable Improvement</span>
    <span data-lang="zh">从“看起来有用”<br>到可度量的能力增量</span>
  </h1>
  <p data-i18n data-en="Methods, benchmarks, tools, and reproducible experiments for evaluating Agent Skills." data-zh="研究如何设计测试、建立基线、评价轨迹，并判断一个 Agent Skill 是否带来稳定、可归因且值得成本的改善。">研究如何设计测试、建立基线、评价轨迹，并判断一个 Agent Skill 是否带来稳定、可归因且值得成本的改善。</p>
  <div class="hero-actions">
    <a class="button primary" href="{{ '/OUTLINE/' | relative_url }}" data-i18n data-en="Research Outline" data-zh="研究提纲">研究提纲</a>
    <a class="button" href="{{ '/case-studies/alibaba-skill-up/' | relative_url }}">Alibaba skill-up</a>
    <a class="button" href="{{ '/SOURCES/' | relative_url }}" data-i18n data-en="Sources" data-zh="资料索引">资料索引</a>
  </div>
</section>

<div class="section-heading">
  <h2 data-i18n data-en="Evaluation Model" data-zh="评测模型">评测模型</h2>
  <p data-i18n data-en="Keep the system fixed; change the Skill." data-zh="控制系统条件，只改变 Skill。">控制系统条件，只改变 Skill。</p>
</div>

<div class="layer-flow" aria-label="Agent Skill 评测闭环">
  <span>Task Set</span>
  <span>Baseline</span>
  <span>With Skill</span>
  <span>Outcome</span>
  <span>Trajectory</span>
  <span>Regression</span>
</div>

<div class="card-grid">
  <a class="card" href="{{ '/foundations/' | relative_url }}">
    <span class="card-kicker">01 · Foundations</span>
    <h3>先定义“Skill 有效”</h3>
    <p>区分 Agent Eval 与 Skill Eval，明确评测对象、控制变量和证据边界。</p>
    <span class="status">outline</span>
  </a>
  <a class="card" href="{{ '/methods/' | relative_url }}">
    <span class="card-kicker">02 · Evaluation Design</span>
    <h3>从真实任务到可运行 Case</h3>
    <p>测试集、A/B 基线、Activation、Outcome、Trajectory、鲁棒性与安全。</p>
    <span class="status">outline</span>
  </a>
  <a class="card" href="{{ '/measurement/' | relative_url }}">
    <span class="card-kicker">03 · Measurement</span>
    <h3>如何评分，如何相信评分</h3>
    <p>确定性检查、环境状态、Rubric、LLM Judge、人工复核与统计分析。</p>
    <span class="status">outline</span>
  </a>
  <a class="card" href="{{ '/landscape/' | relative_url }}">
    <span class="card-kicker">04 · Landscape</span>
    <h3>工具、Benchmark 与论文</h3>
    <p>只按评测问题组织材料，不按厂商凑目录。</p>
    <span class="status">outline</span>
  </a>
  <a class="card featured" href="{{ '/case-studies/alibaba-skill-up/' | relative_url }}">
    <span class="card-kicker">05 · Case Study</span>
    <h3>Alibaba skill-up</h3>
    <p>一个面向 Agent Skills 的评测与持续演进工具：能力、工作流与待验证问题。</p>
    <span class="status">v1 complete</span>
  </a>
  <a class="card" href="{{ '/experiments/' | relative_url }}">
    <span class="card-kicker">06 · Experiments</span>
    <h3>可复现实验</h3>
    <p>构建统一 Skill Eval Suite，比较无 Skill、旧版本与新版本。</p>
    <span class="status">todo</span>
  </a>
</div>

> 本站是独立研究项目，不隶属于 Alibaba、Anthropic 或其他被讨论的项目与组织。项目名称、商标和上游材料归各自权利人所有。详见[引用与边界]({{ '/ATTRIBUTION/' | relative_url }})。
