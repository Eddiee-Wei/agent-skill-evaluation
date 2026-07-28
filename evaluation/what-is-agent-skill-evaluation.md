---
title: 什么是 Agent Skill Evaluation
description: 区分 Agent Eval 与 Skill Eval，并将 Skill 作为实验干预来设计基线和控制变量。
---

# 什么是 Agent Skill Evaluation

> Agent Skill Evaluation 不是证明 Agent 能完成任务，而是证明 Skill 在其他条件尽量不变时带来了可归因的能力增量。

| 项目 | 内容 |
| --- | --- |
| 分享类型 | 技术分析 / 方法 |
| 验证状态 | 资料研究 |
| 评测对象 | Skill、Baseline、控制变量 |
| 资料快照 | 2026-07-28 |

## 问题

假设一个编码 Agent 最终修复了 Bug，我们能否据此判断加载的 Skill 有效？

不能。至少还有这些可能：

- 模型原本就能修复
- Agent Harness 自带相似规则
- 当前 Prompt 已经包含关键步骤
- 工具、权限或环境帮助 Agent 绕过了 Skill
- 这次只是随机成功
- Skill 被加载了，但 Agent 没有真正遵循它

普通 Agent Eval 往往把“模型 + Harness + 工具 + Prompt + Skill”视为一个整体，回答系统能否完成任务。Skill Eval 则需要把 Skill 单独拿出来，测量它对系统行为的增量。

## Agent Eval 与 Skill Eval 的区别

| 维度 | Agent Eval | Agent Skill Evaluation |
| --- | --- | --- |
| 主要被测对象 | Agent 系统整体 | Skill 这一实验变量 |
| 常见问题 | 系统能否完成任务？ | 加载 Skill 后是否比基线更好？ |
| 常见分数 | 绝对成功率 | 配对差值、稳定性与回归 |
| Baseline | 其他模型或系统版本 | 无 Skill、旧 Skill 或替代 Skill |
| 失败归因 | 系统失败 | Skill、Eval 或环境都可能有问题 |
| 过程要求 | 可选 | 通常需要检查是否触发并遵循 Skill |

**技术分析：** Skill Eval 是 Agent Eval 的一个受控子问题。它复用 Agent Eval 的任务、环境、Trace 和 Grader，但实验设计必须围绕“Skill 是否造成差异”展开。

## 把 Skill 视为实验干预

可以把一次 Skill Evaluation 简化为：

```text
System = Model + Agent Harness + Tools + Permissions + Environment + Task + Skill
```

理想比较只改变最后一项：

```text
Run A = 固定系统条件 + without_skill
Run B = 固定系统条件 + with_skill
```

Skill 的增量可以写成：

```text
Skill Lift = Score(with_skill) - Score(without_skill)
```

如果要判断一次修改是否有效，比较对象应改为旧版本：

```text
Version Lift = Score(current_skill) - Score(old_skill)
```

这两个公式只是概念模型。真实评测还需要处理随机性、评分误差、任务差异和成本。

## 需要固定哪些变量

| 变量 | 为什么要固定 | 常见做法 |
| --- | --- | --- |
| 模型与版本 | 模型升级可能掩盖 Skill 效果 | 锁定模型 ID 和参数 |
| Agent Harness | 系统指令、上下文管理和工具循环会改变行为 | 使用同一 Harness 与配置 |
| 工具与权限 | 新工具可能直接带来能力提升 | 保持工具集合与审批策略一致 |
| 初始环境 | 文件、Git 状态和外部数据会影响结果 | 使用 Fixture 或隔离环境 |
| 任务与输入 | Prompt 差异会引入额外信号 | 对两组复用同一 Case |
| Grader | 评分规则变化会制造虚假提升 | 固定 Assertion、Rubric 和 Judge |
| 运行预算 | Token 或时间上限会改变可完成性 | 使用相同预算并单独记录成本 |

有些变量无法完全固定，例如模型采样和外部服务状态。此时不应假装实验完全确定，而要增加重复运行并记录环境信息。

## 三类 Baseline

### 1. `without_skill`

回答“这个 Skill 相比没有 Skill 是否有价值”。

适合：

- 新 Skill 的首次验证
- 判断模型是否已经具备该能力
- 删除无信息量 Case

局限：

- 没有 Skill 的 Agent 可能缺少必要领域知识
- 两组上下文长度不同
- Harness 可能通过其他机制提供了相似指令

### 2. `old_skill`

回答“当前修改是否比上一版本更好”。

适合：

- 修复漏触发或错误步骤
- 重构 `SKILL.md`
- 增删脚本、References 或 Assets
- 发布前回归

旧版本必须保存为不可变快照，不能让两组运行读取到同一份正在编辑的文件。

### 3. 替代 Skill 或通用 Prompt

回答“复杂 Skill 是否优于更简单的方案”。

例如比较：

- 完整 Skill vs. 一段短 Prompt
- 带脚本 Skill vs. 纯指令 Skill
- 专项 Skill vs. 通用工作流 Skill

这种比较有助于判断复杂度和维护成本是否值得。

## 什么才算 Skill 有效

只看最终答案会遗漏很多信息。一个更完整的判断至少包含三层：

1. **Activation**：应该使用时是否触发，不该使用时是否保持安静。
2. **Outcome**：最终回答、文件或环境状态是否正确。
3. **Trajectory**：Agent 是否遵循必要步骤，并避免危险或无效操作。

此外还要检查：

- 多次运行是否稳定
- 是否跨任务和输入改写泛化
- 是否带来新的回归
- Token、时间和费用是否可接受
- 安全与权限边界是否被破坏

三层评价的详细设计见 [Activation、Outcome、Trajectory](activation-outcome-trajectory.md)。

## 一个最小评测例子

假设有一个“修复 GitHub Actions 失败”的 Skill：

| 项目 | 设计 |
| --- | --- |
| Case | 给出一个存在明确 CI 失败的仓库与 PR |
| `without_skill` | Agent 只接收用户任务 |
| `with_skill` | 同一 Agent 额外加载目标 Skill |
| Outcome | 相关测试通过，未改变无关文件 |
| Trajectory | 先读取失败日志，再定位代码；不修改 workflow 来绕过测试 |
| Cost | Token、工具调用次数和耗时 |

如果两组最终都修复成功，但 `with_skill` 明显减少无效修改，这仍可能是有价值的提升。反过来，如果 `with_skill` 成功率相同却显著增加 Token 和耗时，就需要重新判断它的价值。

## 常见误区

### 用“加载后成功”代替配对比较

没有 Baseline，无法知道成功来自 Skill 还是系统原有能力。

### Case 只覆盖 Skill 擅长的例子

这只能证明 Skill 会处理已知模板，不能证明它能泛化或避免误触发。

### 每组只运行一次

一次通过与一次失败可能只是采样波动，不能支持稳定性结论。

### 同时改 Skill、Prompt 和 Grader

当多个变量一起变化时，分数提升无法归因。

### 只汇报平均分

平均分可能掩盖严重回归、长尾失败和成本异常。

## 可复用 Checklist

- [ ] 被测对象明确是 Skill，而不是整个 Agent 系统
- [ ] 模型、Harness、工具、权限、环境和任务尽量固定
- [ ] 至少有 `without_skill` 或 `old_skill` Baseline
- [ ] 两组使用相同 Case、预算和 Grader
- [ ] 分开检查 Activation、Outcome 和 Trajectory
- [ ] 保留失败运行和原始 Trace
- [ ] 记录 Token、耗时和工具调用
- [ ] 使用多次 Trial 判断稳定性
- [ ] 结论说明无法控制的变量和适用边界

## 适用边界与待验证问题

本文给出的是评测设计框架，不代表任何特定 Skill 已经通过验证。

后续仍需通过可复现实验回答：

- 不同 Agent Harness 的 Skill 注入方式会造成多大差异？
- 上下文长度差异如何从 Skill Lift 中分离？
- Activation 和 Outcome 应如何组合成发布门槛？
- 小样本下需要多少次 Trial 才能支持稳定性判断？

## 官方资料

- [什么是 Agent Skill](../foundations/what-is-agent-skill.md)
- [Agent Skills：Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills)
- [Anthropic：Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [Agent Skills Specification](https://agentskills.io/specification)
- [研究 Roadmap](../OUTLINE.md)
