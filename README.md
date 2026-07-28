# Agent Skill Evaluation

> 一个持续更新的 Agent Skill Evaluation 技术专题：从 Agent Skill 的结构与运行机制出发，建立评测方法，再精读大厂和技术专家的一手文章，最后用实验形成自己的判断。

🌐 [GitHub Pages 阅读版（发布后）](https://eddiee-wei.github.io/agent-skill-evaluation/)

## 这个专题怎样展开

```text
Agent Skill
    ↓
Agent Skill Evaluation
    ↓
行业与专家文章精读
    ↓
实验、回归与个人结论
```

这里不单独介绍 Agent 基础概念。专题从 **Agent Skill** 开始，重点回答：

- Skill 是什么，与 Prompt、Tool、MCP、Workflow 有什么区别？
- 如何证明一个 Skill 真正改善了 Agent，而不是“看起来有用”？
- 大厂和技术专家怎样设计 Agent / Skill Evaluation？
- 哪些观点可以迁移，哪些仍需要自己做实验？

Alibaba `skill-up` 只是精读系列中的第一篇，不是整个项目的中心。

## 推荐阅读顺序

### 01｜Agent Skill

| 文章 | 回答的问题 | 状态 |
| --- | --- | --- |
| [什么是 Agent Skill](foundations/what-is-agent-skill.md) | Skill 的结构、渐进式加载和能力边界是什么？ | v1 |

### 02｜Agent Skill Evaluation

| 文章 | 回答的问题 | 状态 |
| --- | --- | --- |
| [什么是 Agent Skill Evaluation](evaluation/what-is-agent-skill-evaluation.md) | Skill Eval 与普通 Agent Eval 有什么区别？ | v1 |
| [如何设计能证明 Skill 价值的 Eval Case](evaluation/design-skill-eval-cases.md) | Case、Baseline、Fixture 和 Assertion 怎样组合？ | v1 |
| [Activation、Outcome、Trajectory 三层评价](evaluation/activation-outcome-trajectory.md) | 为什么只检查最终结果不够？ | v1 |

### 03｜行业与专家精读

| 编号 | 机构 | 文章 | 本专题关注点 |
| --- | --- | --- | --- |
| 01 | Alibaba | [skill-up：从评测到持续演进](readings/alibaba-skill-up.md) | 专项 Harness、Case、Judge、Baseline 和迭代 |
| 02 | Anthropic | [Demystifying evals for AI agents](readings/anthropic-demystifying-agent-evals.md) | Task、Trial、Outcome、Trace、Grader 与长期维护 |
| 03 | OpenAI | [Trace grading：从结果分数走向过程诊断](readings/openai-trace-grading.md) | 结构化轨迹评分、失败定位和产品边界 |

每篇精读都使用同一结构：

1. 原文、作者 / 机构和资料快照
2. 为什么读这篇
3. 原文解决的问题与论证结构
4. 核心观点和关键机制
5. 精华提炼
6. 我的分析：价值、局限与不可直接迁移的部分
7. 对 Agent Skill Evaluation 的启发
8. 可执行清单、开放问题和延伸阅读

完整栏目见[行业与专家精读](readings/index.md)，写作格式见[精读模板](.github/READING_TEMPLATE.md)。

### 04｜实验与结论

[实验与回归](experiments/index.md)用于保存可复现的 Case、配置、运行结果、Trace、评分和失败样本。目前已完成方法设计，真实实验数据将在能够复现后发布，不用示例数字冒充结论。

## 核心问题

Agent 能完成任务，不等于 Skill 有效。模型本身可能已经会做这件事；一次成功也可能来自随机性、额外上下文或 Agent Harness 的默认能力。

要判断 Skill 是否真正带来增量，需要尽量固定模型、Harness、工具、权限、环境和任务，只改变 Skill：

```text
Skill Lift = Score(with_skill) - Score(without_skill)
```

优化已有 Skill 时，更合适的比较通常是：

```text
Version Lift = Score(current_skill) - Score(old_skill)
```

专题不仅检查最终答案，还关注：

- **Activation**：该触发时触发，不该触发时保持安静。
- **Outcome**：最终回答、文件或环境状态正确。
- **Trajectory**：关键步骤被遵循，危险和无效操作被避免。
- **Reliability**：提升能在重复运行和输入变化下保持。
- **Cost**：质量提升值得额外 Token、时间和费用。

## 证据标记

- **官方事实**：由相邻的一手来源直接支持。
- **技术分析**：基于公开事实形成的解释、比较或推断。
- **实践观察**：亲自执行后记录的过程和结果。
- **待验证**：尚无足够实验或证据，不写成确定结论。

文章状态也会区分 `资料研究`、`部分验证`、`已实践` 和 `待验证`。

## 持续更新

- [专题 Roadmap](OUTLINE.md)
- [资料索引](SOURCES.md)
- [引用、署名与研究边界](ATTRIBUTION.md)

接下来将继续补充 Agent Skills 官方评测工作流、Inspect AI、LangSmith / AgentEvals、Microsoft、Google 以及技术专家关于 Judge 校准、非确定性和 Benchmark 有效性的文章。

这是独立研究与技术分享项目，不是 Alibaba、Anthropic、OpenAI 或其他被讨论组织的官方文档，也不代表其立场。
