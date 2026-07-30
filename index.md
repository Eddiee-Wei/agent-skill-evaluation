---
layout: default
title: Home
page_class: home
description: 从 Agent Skill 到可归因 Evaluation，再到大厂与技术专家文章精读和独立实验。
---

<section class="library-intro" aria-labelledby="library-title">
  <h1 id="library-title">Agent Skill Evaluation</h1>
</section>

<form class="library-search" role="search" data-library-search>
  <label class="visually-hidden" for="library-query" data-i18n data-en="Search collections and articles" data-zh="搜索专题与文章">搜索专题与文章</label>
  <input
    id="library-query"
    name="query"
    type="search"
    autocomplete="off"
    placeholder="搜索专题与文章"
    data-placeholder-en="Search collections and articles"
    data-placeholder-zh="搜索专题与文章"
    aria-describedby="search-result-status"
  >
  <span id="search-result-status" class="visually-hidden" aria-live="polite"></span>
</form>

<section class="collection-section" aria-labelledby="collection-title" data-filter-section>
  <h2 id="collection-title" class="visually-hidden" data-i18n data-en="Research collections" data-zh="专题资料库">专题资料库</h2>

  <div class="collection-list">
    <a class="collection-item" href="{{ '/foundations/' | relative_url }}" data-filter-item data-search="agent skill 基础 fundamentals prompt tool mcp workflow">
      <img src="{{ '/assets/images/collections/agent-skill.png' | relative_url }}" alt="" width="480" height="200">
      <span class="collection-copy">
        <strong>Agent Skill</strong>
        <span data-lang="zh">理解目录结构、渐进式加载，以及 Skill 与 Prompt、Tool、MCP、Workflow 的能力边界。</span>
        <span data-lang="en">Understand directory structure, progressive loading, and the boundary between skills, prompts, tools, MCP, and workflows.</span>
      </span>
      <span class="collection-meta">
        <span data-i18n data-en="1 article" data-zh="1 篇文章">1 篇文章</span>
        <span class="collection-action" data-i18n data-en="View collection" data-zh="查看专题">查看专题</span>
      </span>
    </a>

    <a class="collection-item" href="{{ '/evaluation/' | relative_url }}" data-filter-item data-search="skill evaluation eval case baseline activation outcome trajectory 评测">
      <img src="{{ '/assets/images/collections/skill-evaluation.png' | relative_url }}" alt="" width="480" height="200">
      <span class="collection-copy">
        <strong>Skill Evaluation</strong>
        <span data-lang="zh">用配对 Baseline、Eval Case、Activation、Outcome 和 Trajectory 证明 Skill 的可归因增量。</span>
        <span data-lang="en">Use paired baselines, eval cases, activation, outcome, and trajectory to measure attributable skill lift.</span>
      </span>
      <span class="collection-meta">
        <span data-i18n data-en="3 articles" data-zh="3 篇文章">3 篇文章</span>
        <span class="collection-action" data-i18n data-en="View collection" data-zh="查看专题">查看专题</span>
      </span>
    </a>

    <a class="collection-item" href="{{ '/readings/' | relative_url }}" data-filter-item data-search="industry readings alibaba anthropic openai 行业 专家 精读 research">
      <img src="{{ '/assets/images/collections/industry-readings.png' | relative_url }}" alt="" width="480" height="200">
      <span class="collection-copy">
        <strong data-i18n data-en="Industry & Expert Readings" data-zh="行业与专家精读">行业与专家精读</strong>
        <span data-lang="zh">还原大厂与技术专家的一手文章，区分官方事实、技术分析和仍待验证的结论。</span>
        <span data-lang="en">Reconstruct first-party industry work while separating official facts, analysis, and open questions.</span>
      </span>
      <span class="collection-meta">
        <span data-i18n data-en="3 readings" data-zh="3 篇精读">3 篇精读</span>
        <span class="collection-action" data-i18n data-en="View collection" data-zh="查看专题">查看专题</span>
      </span>
    </a>

    <a class="collection-item" href="{{ '/experiments/' | relative_url }}" data-filter-item data-search="experiments regression trace score reliability cost 实验 回归 复现">
      <img src="{{ '/assets/images/collections/experiments-regression.png' | relative_url }}" alt="" width="480" height="200">
      <span class="collection-copy">
        <strong data-i18n data-en="Experiments & Regression" data-zh="实验与回归">实验与回归</strong>
        <span data-lang="zh">保存 Case、Trace、评分、成本和失败运行，用复现实验检验阅读所得。</span>
        <span data-lang="en">Preserve cases, traces, scores, costs, and failed runs so conclusions can be reproduced and challenged.</span>
      </span>
      <span class="collection-meta">
        <span data-i18n data-en="Roadmap" data-zh="持续更新">持续更新</span>
        <span class="collection-action" data-i18n data-en="View collection" data-zh="查看专题">查看专题</span>
      </span>
    </a>
  </div>
</section>

<section class="recent-section" aria-labelledby="recent-title" data-filter-section>
  <div class="section-heading">
    <h2 id="recent-title" data-i18n data-en="Current readings" data-zh="当前精读">当前精读</h2>
    <a href="{{ '/readings/' | relative_url }}" data-i18n data-en="View all readings" data-zh="查看全部精读">查看全部精读</a>
  </div>

  <div class="recent-list">
    <a class="recent-item" href="{{ '/readings/alibaba-skill-up/' | relative_url }}" data-filter-item data-search="alibaba skill-up evaluation continuous evolution 评测 持续演进">
      <span class="reading-source">Alibaba</span>
      <strong>skill-up：从评测到持续演进</strong>
      <span data-i18n data-en="Industry reading" data-zh="行业精读">行业精读</span>
    </a>
    <a class="recent-item" href="{{ '/readings/anthropic-demystifying-agent-evals/' | relative_url }}" data-filter-item data-search="anthropic demystifying evals ai agents task trial grader">
      <span class="reading-source">Anthropic</span>
      <strong>Demystifying evals for AI agents</strong>
      <span data-i18n data-en="Industry reading" data-zh="行业精读">行业精读</span>
    </a>
    <a class="recent-item" href="{{ '/readings/openai-trace-grading/' | relative_url }}" data-filter-item data-search="openai trace grading decision tool call failure process 轨迹 评分">
      <span class="reading-source">OpenAI</span>
      <strong>Trace grading：从结果分数走向过程诊断</strong>
      <span data-i18n data-en="Industry reading" data-zh="行业精读">行业精读</span>
    </a>
  </div>
</section>

<p class="filter-empty" data-filter-empty hidden data-i18n data-en="No matching collections or readings. Try another keyword." data-zh="没有匹配的专题或精读，请换一个关键词。">没有匹配的专题或精读，请换一个关键词。</p>

<aside class="independence-note">
  <span data-i18n data-en="Independent research" data-zh="独立研究">独立研究</span>
  <p data-i18n data-en="This project is not affiliated with the organizations discussed. Articles distinguish official facts, technical analysis, practical observations, and open questions." data-zh="本站不隶属于文中讨论的组织。正文区分官方事实、技术分析、实践观察和待验证结论。">本站不隶属于文中讨论的组织。正文区分官方事实、技术分析、实践观察和待验证结论。</p>
  <a href="{{ '/ATTRIBUTION/' | relative_url }}" data-i18n data-en="Read attribution and scope" data-zh="查看引用与边界">查看引用与边界</a>
</aside>
