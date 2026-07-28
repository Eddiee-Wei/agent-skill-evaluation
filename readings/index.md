---
title: 行业与专家精读
---

# 03｜行业与专家精读

> 阅读大厂、开源项目和技术专家的一手文章：先还原原文，再提炼精华，最后讨论它对 Agent Skill Evaluation 的价值与边界。

## 阅读方法

每篇精读固定回答五个问题：

1. 原文在解决什么问题？
2. 它给出的核心概念、方法或工程机制是什么？
3. 哪些内容最值得保留？
4. 哪些结论不能直接迁移到 Skill Evaluation？
5. 它能转化成哪些评测设计或实验？

## 已发布

| 编号 | 机构 / 作者 | 精读内容 | 重点 |
| --- | --- | --- | --- |
| 01 | Alibaba | [skill-up：从评测到持续演进]({{ '/readings/alibaba-skill-up/' | relative_url }}) | 专项 Harness、Baseline、Judge 与迭代 |
| 02 | Anthropic | [Demystifying evals for AI agents]({{ '/readings/anthropic-demystifying-agent-evals/' | relative_url }}) | Task、Trial、Grader、Outcome、Trace 与长期维护 |
| 03 | OpenAI | [Trace grading：从结果分数走向过程诊断]({{ '/readings/openai-trace-grading/' | relative_url }}) | 结构化 Trace 评分、回归定位与产品边界 |

## 后续候选

- Agent Skills 官方 Eval 工作流：`with_skill / without_skill`、Assertion、成本与人工复核
- Inspect AI：Dataset、Solver、Scorer 与 Agent Harness
- LangSmith / AgentEvals：离线、在线与 Pairwise Evaluation
- Microsoft、Google 的 Agent Evaluation 实现
- 技术专家关于 Judge 校准、Benchmark 有效性和非确定性的文章

完整选题见[研究 Roadmap]({{ '/OUTLINE/' | relative_url }})。
