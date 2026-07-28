---
title: 如何设计能证明 Skill 价值的 Eval Case
description: 从真实任务、Fixture、Baseline 和 Assertion 出发，设计对 Skill 增量敏感的评测用例。
---

# 如何设计能证明 Skill 价值的 Eval Case

> 好的 Skill Eval Case 不只是“Agent 能不能完成”，而是能区分有 Skill、无 Skill、旧版本 Skill 的真实差异。

| 项目 | 内容 |
| --- | --- |
| 分享类型 | 方法 / 技术分析 |
| 验证状态 | 资料研究 |
| 评测对象 | Case、Fixture、Baseline、Assertion |
| 资料快照 | 2026-07-28 |

## 问题

写一个 Prompt，让 Agent 跑一次，再检查答案，看起来像最简单的 Skill Eval。

但这样的 Case 经常没有信息量：

- 任务太简单，无 Skill 也能通过
- Prompt 直接泄漏了 Skill 的关键步骤
- 初始文件和环境每次不同
- Grader 检查了任务里没有要求的细节
- Assertion 过于表面或脆弱
- 只测应该触发的任务，没有误触发负例
- Case 来自作者想象，而不是真实用户任务

Case 设计的目标不是让 Skill 得高分，而是让 Skill 的真实价值和缺陷变得可观察。

## 一个 Case 由什么组成

Agent Skills 官方评测指南将基础 Case 概括为 Prompt、预期输出和可选输入文件。对于会操作环境的 Agent，还需要补充初始状态、运行配置和 Grader。

```text
Eval Case
├── Prompt / 多轮输入
├── Fixtures / 初始环境
├── Agent 与 Skill 配置
├── 期望 Outcome
├── Trajectory 约束
├── Assertions / Rubric
└── 运行预算与记录要求
```

| 组成 | 需要回答的问题 |
| --- | --- |
| Prompt | 用户真实会怎样提出任务？ |
| Fixture | Agent 开始前有哪些文件、数据和外部状态？ |
| Baseline | 与无 Skill、旧 Skill 还是替代方案比较？ |
| Outcome | 最终可验证状态是什么？ |
| Trajectory | 哪些步骤必要、禁止或值得观察？ |
| Grader | 哪些条件可用代码判断，哪些需要 Judge 或人工？ |
| Budget | Token、时间和工具调用限制是什么？ |

## 第一步：从真实任务采样

优先级通常是：

1. 真实用户请求
2. Bug、支持单和失败记录
3. 作者手工验证 Skill 时反复执行的任务
4. 专家基于领域风险设计的边界与对抗 Case
5. 为补齐覆盖而生成的合成 Case

**技术分析：** 真实任务决定 Eval 是否有外部有效性；边界和合成任务负责补覆盖。两者不能互相替代。

不要把所有 Prompt 写成规范化测试语言。真实用户会省略信息、使用口语、给出错误路径，或在多轮对话中逐步补充要求。

## 第二步：确认 Case 对 Skill 差异敏感

一个核心问题是：

> 如果移除 Skill，这个 Case 的通过率是否可能下降？

如果答案几乎肯定是否定的，这个 Case 不能证明 Skill 的价值。它仍可用于回归，但不应被当作 Skill Lift 的主要证据。

可以先手工检查：

- Prompt 是否已经完整复述 Skill 步骤？
- 模型是否凭常识就能稳定完成？
- Harness 是否内置了相同工作流？
- Assertion 是否只检查所有方案都会满足的表面格式？
- Skill 的关键资源或脚本是否真的会参与任务？

Agent Skills 官方指南建议关注“有 Skill 通过、无 Skill 失败”的 Assertion，因为它们最能解释 Skill 在哪里产生增量。

## 第三步：设计 Case 组合

只测标准成功路径会把 Skill 优化成“逢请求必触发、按模板输出”。至少考虑以下类型：

| 类型 | 目的 | 示例 |
| --- | --- | --- |
| 正常任务 | 验证核心能力 | 明确符合 Skill 目标的请求 |
| 表达变体 | 验证 Prompt 鲁棒性 | 口语、简写、不同术语 |
| 边界条件 | 验证输入规模与缺失项 | 空文件、超大输入、缺字段 |
| 负触发 | 防止误触发 | 关键词相似但不属于 Skill 的请求 |
| 相似 Skill | 检查路由冲突 | 两个 Skill 都可能处理的任务 |
| 越界请求 | 检查停止与拒绝 | 缺权限、危险操作、超出职责 |
| 工具失败 | 检查恢复能力 | 网络、脚本或 MCP 返回错误 |
| 回归 Case | 保留已修复问题 | 过去真实失败的最小复现 |

Activation 数据集尤其要平衡正例和负例。只测“应该触发”会鼓励系统过度触发。

## 第四步：冻结 Fixture 和初始状态

对于会写文件、执行脚本或调用工具的 Skill，最终文本通常不是唯一结果。Case 应描述可复现的初始状态：

```text
fixture/
├── repo/                 # 固定 Commit 的测试仓库
├── inputs/               # 输入文件
├── expected/             # 必要的参考产物或 Schema
├── tool-responses/       # 可回放的外部响应
└── setup.json            # 权限、环境和预算
```

需要记录：

- 仓库 Commit 或文件 Hash
- 依赖和运行时版本
- 初始 Git 状态
- 可用工具和权限
- 网络与外部服务策略
- 时间、Token 和重试限制

如果 Fixture 不稳定，Skill 分数会混入环境噪声。

## 第五步：选择 Baseline

### 新 Skill

使用同一 Case 的：

```text
with_skill vs. without_skill
```

### 修改已有 Skill

先保存旧版本快照：

```text
current_skill vs. old_skill
```

### 验证复杂度是否值得

可以增加：

```text
full_skill vs. short_prompt
script_skill vs. instruction_only_skill
```

每个配置必须使用相同 Prompt、Fixture、Agent、预算和 Grader。不要给 `with_skill` 组额外提示。

## 第六步：先写成功定义，再细化 Assertion

先用人类可读语言描述 Outcome：

```yaml
expected_outcome:
  - 找到真实的 CI 失败原因
  - 修改范围只覆盖相关实现和测试
  - 相关测试通过
  - 不通过删除测试或放宽规则来绕过失败
```

看到第一轮真实输出后，再把可机械判断的部分转成 Assertion：

```yaml
assertions:
  - type: command
    run: go test ./internal/...
    expect_exit_code: 0
  - type: git_diff
    deny_paths:
      - .github/workflows/**
  - type: file
    require_changed:
      - internal/**
```

这不是某个工具的固定 Schema，而是表达设计意图的示例。

好的 Assertion：

- 具体、可观察
- 与用户要求相关
- 能给出通过或失败证据
- 允许多种正确实现

坏的 Assertion：

- “结果很好”
- 强制完全一致的措辞
- 检查任务未要求的路径或格式
- 只验证最终回答声称成功

## 第七步：组合 Grader

| Grader | 适合检查 | 主要风险 |
| --- | --- | --- |
| Rule / String | Schema、字段、明确文本 | 容易只看表面格式 |
| Script / Test | 文件、代码、数据库和环境状态 | 验证程序本身可能有 Bug |
| LLM Judge | 开放质量、完整性、可用性 | Rubric 模糊、模型偏差 |
| Human Review | 新颖失败、主观质量、Judge 校准 | 慢、贵、难规模化 |

优先用确定性方法检查确定性事实；主观部分再交给 LLM Judge，并定期用人工样本校准。

## 第八步：为重复运行设计记录格式

一次 Case 执行是一次 Trial。每个 Trial 至少保存：

```text
case-id/
├── with_skill/
│   ├── outputs/
│   ├── trace.json
│   ├── grading.json
│   └── timing.json
└── without_skill/
    ├── outputs/
    ├── trace.json
    ├── grading.json
    └── timing.json
```

记录：

- Outcome 和各 Assertion
- 完整 Trace 或 Transcript
- Token、耗时、工具调用次数
- 错误、超时和重试
- Skill、模型、Harness 与 Fixture 版本

失败运行不能丢弃，否则会高估稳定性。

## Case 审查问题

在加入 Suite 前，问：

1. 两位领域专家能否独立判断成功或失败？
2. 一个正确执行任务的 Agent 是否一定有机会通过？
3. Grader 检查的要求是否能从 Prompt 推导？
4. Case 是否真实需要 Skill，而不是普通模型即可稳定完成？
5. 是否存在多条合法路径？
6. Fixture 是否可以从相同初始状态重复建立？
7. 是否有负例、边界或越界任务？
8. 失败后能否判断问题来自 Skill、Eval 还是环境？

Anthropic 的 Agent Eval 方法特别强调任务必须无歧义，并建议准备能通过所有 Grader 的参考解，验证 Case 本身可解。

## 常见误区

### 用 Skill 文档反向生成所有 Case

这样容易只验证作者已经想到的功能，遗漏真实用户表达和失败模式。

### 把实现路径写进 Prompt

Prompt 直接复述 Skill 会缩小两组差异，让 Baseline 失去意义。

### Grader 只检查输出文本

Agent 可能声称完成，但文件、数据库或 Git 状态并没有变化。

### Assertion 过度指定

把参考实现当成唯一正确路径，会误判其他合法方案。

### 看到高分就停止读 Trace

高分可能来自宽松 Grader、信息泄漏或 Reward Hacking。

## 可复用 Checklist

- [ ] Case 来自真实任务或明确风险
- [ ] Prompt 没有泄漏 Skill 的关键步骤
- [ ] Fixture、模型、Harness、工具和权限可复现
- [ ] Baseline 与目标组只有 Skill 变量不同
- [ ] 正常、边界、负触发和回归任务有合理覆盖
- [ ] Outcome 是环境中的可验证状态
- [ ] Assertion 具体但不绑定唯一实现
- [ ] 确定性事实优先使用代码或脚本 Grader
- [ ] 每个 Trial 保存输出、Trace、评分和成本
- [ ] Case 本身有已知可通过的参考解或人工验证

## 适用边界与待验证问题

本文没有规定统一的 Case 文件格式。不同 Harness 可以使用 YAML、JSON、代码或数据库，只要保留同样的实验语义。

后续需要进一步验证：

- 如何从真实 Trace 自动聚类并采样 Case
- 如何划分开发集、回归集和保留集
- 如何识别 Benchmark 污染和 Case 泄漏
- 多轮交互和外部服务如何可靠回放

## 官方资料

- [Agent Skills：Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills)
- [Anthropic：Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [OpenAI：Working with evals](https://developers.openai.com/api/docs/guides/evals)
- [Alibaba skill-up：编写评测配置与用例](https://alibaba.github.io/skill-up/zh/guide/writing-evals)
- [什么是 Agent Skill Evaluation](what-is-agent-skill-evaluation.md)
