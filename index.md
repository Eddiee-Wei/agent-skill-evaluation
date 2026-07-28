---
layout: default
title: Home
page_class: home
description: 从 Agent Skill 到可归因 Evaluation，再到大厂与技术专家文章精读和独立实验。
---

<section class="hero">
  <span class="eyebrow" data-i18n data-en="AGENT SKILL EVALUATION · READING & RESEARCH SERIES" data-zh="AGENT SKILL EVALUATION · 技术专题与精读系列">AGENT SKILL EVALUATION · 技术专题与精读系列</span>
  <h1>
    <span data-lang="en">Understand Skills.<br>Measure Their Real Lift.</span>
    <span data-lang="zh">理解 Agent Skill，<br>证明它真正有效。</span>
  </h1>
  <p data-i18n data-en="A continuing series from Agent Skill fundamentals and evaluation methods to close readings of industry work and reproducible experiments." data-zh="从 Agent Skill 基础和 Evaluation 方法出发，精读大厂与技术专家的一手文章，再通过可复现实验形成自己的判断。">从 Agent Skill 基础和 Evaluation 方法出发，精读大厂与技术专家的一手文章，再通过可复现实验形成自己的判断。</p>
  <div class="hero-actions">
    <a class="button primary" href="{{ '/foundations/what-is-agent-skill/' | relative_url }}" data-i18n data-en="Start with Agent Skill" data-zh="从 Agent Skill 开始">从 Agent Skill 开始</a>
    <a class="button" href="{{ '/readings/' | relative_url }}" data-i18n data-en="Industry Readings" data-zh="行业与专家精读">行业与专家精读</a>
    <a class="button" href="{{ '/OUTLINE/' | relative_url }}" data-i18n data-en="Series Roadmap" data-zh="专题 Roadmap">专题 Roadmap</a>
  </div>
</section>

<div class="section-heading">
  <h2 data-i18n data-en="Reading Path" data-zh="专题阅读路径">专题阅读路径</h2>
  <p data-i18n data-en="No separate Agent primer: start from the subject we actually evaluate." data-zh="不单独介绍 Agent，从真正的评测对象 Agent Skill 开始。">不单独介绍 Agent，从真正的评测对象 Agent Skill 开始。</p>
</div>

<div class="layer-flow" aria-label="专题阅读路径">
  <span>Agent Skill</span>
  <span>Skill Evaluation</span>
  <span>Industry Readings</span>
  <span>Experiments</span>
</div>

<div class="card-grid">
  <a class="card featured" href="{{ '/foundations/' | relative_url }}">
    <span class="card-kicker">01 · Agent Skill</span>
    <h3>什么是 Agent Skill</h3>
    <p>理解目录结构、渐进式加载，以及 Skill 与 Prompt、Tool、MCP、Workflow 的边界。</p>
    <span class="status">v1</span>
  </a>
  <a class="card featured" href="{{ '/evaluation/' | relative_url }}">
    <span class="card-kicker">02 · Skill Evaluation</span>
    <h3>怎样证明 Skill 真正有效</h3>
    <p>用配对 Baseline、Eval Case、Activation、Outcome 和 Trajectory 测量可归因增量。</p>
    <span class="status">3 articles</span>
  </a>
  <a class="card featured" href="{{ '/readings/' | relative_url }}">
    <span class="card-kicker">03 · Industry & Expert Readings</span>
    <h3>先还原原文，再提炼和分析</h3>
    <p>已完成 Alibaba、Anthropic 和 OpenAI 三篇精读，并持续扩展一手资料。</p>
    <span class="status">3 readings</span>
  </a>
  <a class="card" href="{{ '/experiments/' | relative_url }}">
    <span class="card-kicker">04 · Experiments</span>
    <h3>实验、回归与个人结论</h3>
    <p>保存 Case、Trace、评分、成本和失败运行，用复现实验检验阅读所得。</p>
    <span class="status">roadmap</span>
  </a>
</div>

<div class="section-heading">
  <h2 data-i18n data-en="Current Readings" data-zh="当前精读">当前精读</h2>
  <p data-i18n data-en="Alibaba is one entry in the series, not the center of the project." data-zh="Alibaba 是系列中的一篇，不是项目中心。">Alibaba 是系列中的一篇，不是项目中心。</p>
</div>

<div class="card-grid">
  <a class="card" href="{{ '/readings/alibaba-skill-up/' | relative_url }}">
    <span class="card-kicker">READING 01 · ALIBABA</span>
    <h3>skill-up：从评测到持续演进</h3>
    <p>专项 Harness 如何连接 Case、Environment、Engine、Judge、Baseline 和报告。</p>
    <span class="status">research</span>
  </a>
  <a class="card" href="{{ '/readings/anthropic-demystifying-agent-evals/' | relative_url }}">
    <span class="card-kicker">READING 02 · ANTHROPIC</span>
    <h3>Demystifying evals for AI agents</h3>
    <p>Task、Trial、Outcome、Trace、Grader 和长期 Eval 维护体系。</p>
    <span class="status">research</span>
  </a>
  <a class="card" href="{{ '/readings/openai-trace-grading/' | relative_url }}">
    <span class="card-kicker">READING 03 · OPENAI</span>
    <h3>Trace grading</h3>
    <p>从结果分数深入到决策、工具调用、关键步骤和失败原因。</p>
    <span class="status">research</span>
  </a>
</div>

> 本站是独立技术分享与研究项目，不隶属于 Alibaba、Anthropic、OpenAI 或其他被讨论的项目与组织。正文区分官方事实、技术分析、实践观察和待验证结论。详见[引用与边界]({{ '/ATTRIBUTION/' | relative_url }})。
