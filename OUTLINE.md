---
title: Agent Skill Evaluation 专题 Roadmap
---

# Agent Skill Evaluation 专题 Roadmap

> 本专题按照“基础理解 → 评测方法 → 外部精读 → 独立实验”展开。只有已形成正文的内容标记为 `v1`。

## 专题主线

```text
01 Agent Skill
        ↓
02 Agent Skill Evaluation
        ↓
03 行业与专家精读
        ↓
04 实验、回归与个人结论
```

不单独设置 Agent 基础介绍。Alibaba `skill-up` 只是精读系列第一篇。

## 已发布

| 章节 | 内容 | 状态 |
| --- | --- | --- |
| Agent Skill | [什么是 Agent Skill](foundations/what-is-agent-skill.md) | v1 |
| Skill Evaluation | [什么是 Agent Skill Evaluation](evaluation/what-is-agent-skill-evaluation.md) | v1 |
| Skill Evaluation | [如何设计能证明 Skill 价值的 Eval Case](evaluation/design-skill-eval-cases.md) | v1 |
| Skill Evaluation | [Activation、Outcome、Trajectory 三层评价](evaluation/activation-outcome-trajectory.md) | v1 |
| 精读 01 | [Alibaba skill-up：从评测到持续演进](readings/alibaba-skill-up.md) | research |
| 精读 02 | [Anthropic：Demystifying evals for AI agents](readings/anthropic-demystifying-agent-evals.md) | research |
| 精读 03 | [OpenAI Trace grading：从结果分数走向过程诊断](readings/openai-trace-grading.md) | research |

## 01｜Agent Skill

### 已完成

- Agent Skill 的目录结构与核心资源
- Discovery、Activation、Execution 三阶段
- Skill 与 Prompt、Tool、MCP、Workflow、Plugin 的边界
- 为什么“能够加载”不等于“行为有效”

### 后续

- `description` 与触发边界设计
- References、Scripts、Assets 的使用原则
- 多 Skill 组合、冲突和依赖
- 不同 Agent Harness 的兼容性与行为差异
- Skill 权限、脚本和供应链风险

## 02｜Agent Skill Evaluation

专题始终围绕一个问题：

> 在模型、Agent Harness、工具、权限、环境和任务尽可能保持一致时，怎样证明 Skill 本身带来了稳定、可归因且值得成本的能力增量？

### 已完成的方法

- Skill Eval 与 Agent Eval 的区别
- `with_skill / without_skill` 与 `old_skill / current_skill`
- 真实任务、Fixture、正负例、Assertion 和 Reference Solution
- Activation、Outcome、Trajectory 三层评价
- Rule、Script、Model Judge 和人工复核的基本边界

### 待展开专题

#### Grader 设计与校准

- Pointwise、Pairwise、Reference-based 与盲评
- Rubric 粒度、权重、阈值与可判定性
- LLM Judge 的偏差和人工 Gold Set 校准
- Reward Hacking 与 Grader 过拟合

#### 稳定性、统计与成本

- Trial、重复运行和随机性
- Mean、Stddev、置信区间与 Flaky Rate
- `pass@k`、`pass^k` 与配对比较
- Token、耗时、费用和 Quality–Cost Frontier

#### 鲁棒性与泛化

- Prompt 改写、缺失信息、输入规模和工具错误
- 跨模型、跨 Harness、跨语言
- Skill 对模型升级和 Runtime 变化的敏感性
- 格式兼容与行为等价的区别

#### 安全与回归

- Prompt Injection、权限越界和危险操作
- Skill 脚本、依赖与供应链
- Capability Eval 与 Regression Eval
- 失败 Case、保留集、发布门槛和线上 Trace 回流

## 03｜行业与专家精读

### 固定格式

```text
原文信息与资料快照
→ 为什么读
→ 原文问题与结构
→ 核心观点 / 机制
→ 精华提炼
→ 我的分析
→ 对 Skill Evaluation 的启发
→ 局限、实验和延伸阅读
```

### 已发布

1. Alibaba `skill-up`
2. Anthropic《Demystifying evals for AI agents》
3. OpenAI Trace grading

### 下一批候选

- Agent Skills《Evaluating skill output quality》
- Inspect AI 的 Dataset / Solver / Scorer / Agent Harness
- LangSmith / AgentEvals 的离线、在线与 Pairwise Evaluation
- Microsoft Agent Framework Evaluation
- Google Agent Evaluation
- AgentIF、τ-bench、ToolSandbox、TRAJECT-Bench 等 Benchmark 原文
- 技术专家关于 LLM-as-a-Judge、Benchmark 质量和 Agent 非确定性的文章

每一篇都优先使用官方仓库、官方文档或论文原文，不用二手总结代替一手资料。

## 04｜实验、回归与个人结论

首组实验计划：

1. 选择一个边界清晰的 Skill。
2. 建立 `without / old / current` 三组。
3. 对同一 Case 执行多次 Trial。
4. 分开评价 Activation、Outcome 和 Trajectory。
5. 比较 Rule、LLM Judge 与人工判断。
6. 记录 Token、耗时、工具调用和失败运行。
7. 将真实失败固化为 Regression Case。
8. 汇总哪些外部方法有效、哪些需要修正。

实验发布的最低要求：

- 锁定 Skill、模型、Harness 和 Eval 配置版本
- 保存 Case、Fixture、原始结果和评分证据
- 保留失败运行，不只展示成功样本
- 不使用示例数字冒充实验结果
- 明确事实、测量结果和解释性判断

## 状态定义

| 标记 | 含义 |
| --- | --- |
| `v1` | 已形成可阅读、可修订的第一版 |
| `research` | 已完成一手资料研究，尚无独立实验 |
| `experiment` | 有可复现材料，结论仍在验证 |
| `roadmap` | 选题已记录，尚未形成正文 |
