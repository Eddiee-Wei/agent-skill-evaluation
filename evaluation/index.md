---
title: Agent Skill Evaluation
---

# 02｜Agent Skill Evaluation

> 把 Skill 当作实验变量，使用可重复的 Case、Baseline 和多层 Grader，判断它是否带来稳定、可归因且值得成本的能力增量。

## 推荐阅读顺序

| 顺序 | 文章 | 解决的问题 |
| --- | --- | --- |
| 01 | [什么是 Agent Skill Evaluation](what-is-agent-skill-evaluation.md) | 被测对象、控制变量和 Baseline 是什么？ |
| 02 | [如何设计能证明 Skill 价值的 Eval Case](design-skill-eval-cases.md) | 怎样设计真实、可解、能区分 Skill 差异的任务？ |
| 03 | [Activation、Outcome、Trajectory 三层评价](activation-outcome-trajectory.md) | 为什么不能只检查最终回答？ |

## 核心模型

```text
固定：Model + Harness + Tools + Permissions + Environment + Task
比较：without_skill / old_skill / current_skill
评价：Activation + Outcome + Trajectory + Reliability + Cost
```

## 后续研究

- Grader 选择、Rubric 设计与人工校准
- 重复运行、Flaky Rate、`pass@k` 与 `pass^k`
- 质量、Token、耗时和成本的联合决策
- 多 Skill 冲突、跨 Harness 可移植性和安全评测
- Capability Eval、Regression Eval 与保留测试集

完整选题见[研究 Roadmap]({{ '/OUTLINE/' | relative_url }})。

