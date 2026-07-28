---
title: 资料索引
---

# 资料索引

> 本页记录专题使用的一手资料，以及它们在 Agent Skill Evaluation 中支持什么问题。资料会变化，具体文章仍需标记快照日期和版本。

## Agent Skill 基础

- [Agent Skills Overview](https://agentskills.io/home)
  Skill 的开放格式、目录结构，以及 Discovery、Activation、Execution 三阶段。

- [Agent Skills Specification](https://agentskills.io/specification)
  `SKILL.md`、Metadata、Scripts、References、Assets 和字段约束。

- [Best practices for skill creators](https://agentskills.io/skill-creation/best-practices)
  渐进式披露、文件拆分和 Skill 内容设计。

- [How to add skills support to your agent](https://agentskills.io/client-implementation/adding-skills-support)
  客户端怎样发现并加载 Skills。

## Skill-specific Evaluation

- [Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills)
  Agent Skills 官方评测流程：Case、`with_skill / without_skill`、Assertion、Token / 耗时、盲评、人工复核与迭代。

- [Alibaba skill-up](https://github.com/alibaba/skill-up)
  Agent Skill Evaluation 专项 Harness 案例。

- [skill-up 中文用户手册](https://alibaba.github.io/skill-up/zh/)
  工具工作流、环境、Engine、Judge 和报告说明。

- [skill-up 评测配置与用例](https://alibaba.github.io/skill-up/zh/guide/writing-evals)
  用于分析声明式 Eval Config、Case、Fixture、Baseline 和 Judge。

- [skill-up CLI 命令参考](https://alibaba.github.io/skill-up/zh/guide/cli-reference)
  用于确认工具运行和报告命令。

## Agent Evaluation 方法

- [Anthropic：Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
  Task、Trial、Grader、Transcript、Outcome、Harness、Capability Eval、Regression Eval 与非确定性。
  对应本站[精读 02](readings/anthropic-demystifying-agent-evals.md)。

- [OpenAI：Working with evals](https://developers.openai.com/api/docs/guides/evals)
  数据集、测试标准、Grader 和 Eval Run 的通用工程方法。

- [OpenAI：Trace grading](https://developers.openai.com/api/docs/guides/trace-grading)
  对 Agent 的端到端决策、工具调用和执行步骤进行结构化评分。
  对应本站[精读 03](readings/openai-trace-grading.md)。

- [OpenAI：Introducing AgentKit](https://openai.com/index/introducing-agentkit/)
  Trace grading 的产品背景；页面包含 2026-06-03 的产品收尾更新。

> **生命周期说明（资料快照 2026-07-28）：** OpenAI `Working with evals` 页面说明旧 Evals Platform 计划在 2026-10-31 转为只读，并在 2026-11-30 关闭。专题保留其方法价值，但实际接入前必须重新核对当前产品和迁移路径。

- [Evaluation and Benchmarking of LLM Agents: A Survey](https://arxiv.org/abs/2507.21504)
  Agent Evaluation 的研究分类与问题地图。

- [Survey on Evaluation of LLM-based Agents](https://arxiv.org/abs/2503.16416)
  任务、环境、能力和指标的综述材料。

## Harness 与工程工具

- [Inspect AI](https://inspect.aisi.org.uk/)
  Dataset、Solver、Scorer、Tool 与 Agent Eval Harness。

- [LangSmith：Application-specific evaluation approaches](https://docs.langchain.com/langsmith/evaluation-approaches)
  离线、在线、Reference-based 和 Pairwise 等应用评测方法。

- [Microsoft Agent Framework：Evaluation](https://learn.microsoft.com/en-us/agent-framework/agents/evaluation)
  Agent Framework 下的评测器、数据集和工作流。

- [Google Cloud：Evaluate agents](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/evaluate)
  Agent Engine 的评测流程和指标。

- [OpenAI Evals](https://developers.openai.com/api/docs/guides/evals)
  OpenAI 平台的 Eval 定义、数据和 Run。

## Skill 运行机制与跨 Harness 背景

这些资料只用于确认 Skill 如何被发现、加载和执行，从而设计 Activation、Trajectory 与可移植性 Eval。

- [OpenAI / Codex：Build skills](https://learn.chatgpt.com/docs/build-skills)
- [Anthropic Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [GitHub Copilot：About agent skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)
- [Gemini CLI：Creating Agent Skills](https://geminicli.com/docs/cli/creating-skills/)

## Benchmark

- [AgentIF](https://proceedings.neurips.cc/paper_files/paper/2025/hash/51bb3a8a33610a25aae074bfc51b1b1f-Abstract-Datasets_and_Benchmarks_Track.html) — Agent 场景的复杂指令遵循
- [τ-bench](https://arxiv.org/abs/2406.12045) — 工具、用户与 Agent 的多轮交互
- [ToolSandbox](https://arxiv.org/abs/2408.04682) — 有状态工具交互与动态里程碑
- [TRAJECT-Bench](https://arxiv.org/abs/2510.04550) — 细粒度工具轨迹
- [AgentBench](https://proceedings.iclr.cc/paper_files/paper/2024/hash/e9df36b21ff4ee211a8b71ee8b7e9f57-Abstract-Conference.html)
- [AgentBoard](https://proceedings.neurips.cc/paper_files/paper/2024/hash/877b40688e330a0e2a3fc24084208dfa-Abstract-Datasets_and_Benchmarks_Track.html)
- [GAIA](https://openreview.net/forum?id=fibxvahvs3)
- [Establishing Best Practices in Building Rigorous Agentic Benchmarks](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f316275b44ee2de533102913828a8107-Abstract-Datasets_and_Benchmarks_Track.html)

## 使用规则

- 优先引用官方仓库、官方文档和论文原文。
- 事实尽量就近引用，不只在本页集中罗列。
- 工具行为标记版本、Tag、Commit 或资料快照日期。
- 明确区分上游明确说明、本站技术分析、实践观察和待验证假设。
- 不用二手总结替代可以直接获取的一手来源。
