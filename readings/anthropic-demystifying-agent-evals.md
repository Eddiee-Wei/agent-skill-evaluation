---
title: "精读 02｜Anthropic：Demystifying evals for AI agents"
description: 精读 Anthropic 的 Agent Eval 方法文章，并分析 Task、Trial、Grader、Outcome 与 Trace 对 Skill Evaluation 的启发。
---

# 精读 02｜Anthropic：Demystifying evals for AI agents

> 这篇文章最有价值的地方，不是列出几个指标，而是把 Agent Eval 定义为一套需要长期维护的产品工程系统。

| 项目 | 内容 |
| --- | --- |
| 系列位置 | 行业与专家精读 · 02 |
| 原文机构 | Anthropic |
| 原文标题 | Demystifying evals for AI agents |
| 发布日期 | 2026-01-09 |
| 验证状态 | 资料研究 |
| 资料快照 | 2026-07-28 |

<div class="source-note">
  <p><span class="evidence-label">独立研究</span>本文是对 Anthropic 工程文章的概括与分析，不代表 Anthropic 的观点。</p>
  <p><strong>原文：</strong><a href="https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents">Demystifying evals for AI agents</a>。</p>
</div>

## 为什么读这篇

Agent Skill Evaluation 是 Agent Eval 的受控子问题。要评价 Skill，首先要理解 Agent Eval 中的 Task、Trial、Grader、Transcript、Outcome、Evaluation Harness 和 Agent Harness 分别是什么。

Anthropic 的文章不仅给出这些术语，还讨论了非确定性、环境隔离、Capability / Regression 两类 Eval、Grader 组合、人工校准和长期维护。这些内容能为 Skill Eval 提供底层方法，但不能不加修改地直接套用。

## 原文在解决什么问题

文章从一个现实矛盾出发：Agent 越能自主调用工具、修改环境并根据中间结果调整行为，就越难用单轮“输入—输出”测试评价。

原文的论证结构可以概括为：

```text
定义 Agent Eval 的基本组成
        ↓
解释为什么团队需要 Evals
        ↓
按 Agent 类型讨论 Grader 方法
        ↓
处理非确定性、任务集和环境
        ↓
校准 Grader、阅读 Transcript
        ↓
把 Eval 与线上信号结合并长期维护
```

## 核心概念

| 概念 | 原文含义 | 对 Skill Eval 的作用 |
| --- | --- | --- |
| Task | 一条有输入和成功标准的测试任务 | 对应一个 Skill Eval Case |
| Trial | 对同一 Task 的一次尝试 | 用于观察 Agent 随机性 |
| Grader | 对表现某个方面进行评分的逻辑 | 检查结果、过程、约束和质量 |
| Transcript / Trace | Trial 的完整交互记录 | 判断 Skill 是否真正被遵循 |
| Outcome | Trial 结束后的真实环境状态 | 避免只相信 Agent 的文字声明 |
| Evaluation Harness | 运行、记录、评分和汇总 Eval 的基础设施 | 承载 Skill 配对实验 |
| Agent Harness | 让模型调用工具并完成任务的系统 | Skill Eval 中需要尽量固定的变量 |

原文特别强调 Outcome 与 Transcript 的区别。一个订票 Agent 说“已经预订”只是 Transcript 的一部分；数据库中是否真的存在订单才是 Outcome。

## 精华一：Agent Eval 的最小单位是 Task × Trial

同一 Task 的多次运行可能得到不同结果。只记录一次通过或失败，容易把采样波动误认为能力差异。

Anthropic 区分：

- `pass@k`：多次尝试中至少一次成功，适合“只要找到一个解即可”的任务。
- `pass^k`：多次尝试全部成功，更能表达用户每次都期待可靠结果的场景。

**对 Skill Eval 的启发：** `with_skill` 和 `without_skill` 都需要重复 Trial，并尽可能成对比较；否则所谓 Skill Lift 可能只是两次随机运行的差异。

## 精华二：Capability Eval 与 Regression Eval 目标不同

Capability Eval 问“系统能做到什么”，通常应包含当前还做不好的困难任务，为优化提供上升空间。

Regression Eval 问“已经会的能力有没有退化”，目标通过率应该接近 100%。当一组 Capability Case 被稳定解决后，可以逐步转入 Regression Suite。

**对 Skill Eval 的启发：**

- 新 Skill 需要 Capability Eval，证明它相对基线带来新能力。
- Skill 修改需要 Regression Eval，保证修复没有破坏既有行为。
- 只保留高通过率 Case，会让 Evaluation 失去发现提升空间的能力。

## 精华三：Grader 应分层组合

原文建议：

- 能确定性判断时优先使用代码 Grader。
- 需要开放判断时再使用模型 Grader。
- 用人工评价校准主观 Rubric 和关键结果。

同时，不要把 Agent 锁死在唯一工具调用顺序上。过度刚性的轨迹规则会惩罚合法的新解法；更适合检查必要里程碑、禁止行为和真实 Outcome。

这与本专题的三层模型对应：

```text
Activation：是否在正确任务加载 Skill
Outcome：最终状态是否正确
Trajectory：是否满足必要、安全的过程约束
```

## 精华四：环境和 Eval 本身也会制造错误

文章要求每个 Trial 从干净、隔离的环境开始。残留文件、缓存、共享资源或历史记录都可能让结果虚高，也可能让多个 Trial 产生相关失败。

它还提醒团队检查“零分是不是 Task 或 Grader 坏了”。参考解应该能够通过全部 Grader；失败的 Transcript 也需要人工阅读，确认失败是否公平。

**技术分析：** 这意味着 Eval 不是裁判席上天然正确的一方。Skill、Case、Fixture、Harness 和 Grader 都可能是缺陷来源。

## 我的分析：它还不足以直接证明 Skill 有效

Anthropic 原文主要讨论 Agent 系统整体的 Evaluation。Skill Eval 还需要额外增加两个约束：

### 1. 把 Skill 单独变成实验变量

```text
同一 Model + Harness + Tool + Environment + Task
                 ↓
      with_skill vs. without_skill
```

如果同时更换模型、Prompt 或 Harness，分数变化就不能归因给 Skill。

### 2. 单独评价 Activation

Agent Eval 常从“已经给定某套能力”的状态开始，但 Skill 具有发现和按需加载过程。必须同时准备应触发和不应触发任务，避免一个“什么请求都加载”的 Skill 得到虚假高分。

## 可直接迁移的实践

- 先定义 Task、成功标准和 Reference Solution
- 对同一 Task 执行多个 Trial
- 保持 Trial 环境隔离
- 用确定性 Grader 检查真实 Outcome
- 用模型 Grader处理开放质量，并与人工评分校准
- 阅读成功和失败 Transcript，而不只看汇总分
- 分离 Capability Suite 与 Regression Suite
- 把线上反馈、A/B Test、人工复核作为 Eval 之外的补充证据

## 局限与开放问题

- 原文不是 Agent Skill 专项评测指南，没有讨论 `with_skill / without_skill` 的上下文差异。
- `pass@k` 和 `pass^k` 仍依赖 Trial 相对独立；共享环境会破坏这个前提。
- “优先 Outcome”不代表 Trajectory 不重要。涉及权限、安全、审批或不可逆操作时，正确结果不能抵消危险过程。
- 人工校准频率、样本量和一致性标准仍需按具体业务设计。

## 对本专题的结论

这篇文章提供了 Agent Eval 的骨架：

```text
Task + Trial + Environment + Harness
        ↓
Transcript + Outcome
        ↓
Code / Model / Human Graders
        ↓
Capability + Regression + Long-term Maintenance
```

Agent Skill Evaluation 要做的，是在这套骨架上加入 **Skill 作为受控干预、Activation 数据集和配对 Baseline**。

## 延伸阅读

- [Anthropic：Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [什么是 Agent Skill Evaluation]({{ '/evaluation/what-is-agent-skill-evaluation/' | relative_url }})
- [Activation、Outcome、Trajectory 三层评价]({{ '/evaluation/activation-outcome-trajectory/' | relative_url }})

