---
title: "精读 03｜OpenAI Trace grading：从结果分数走向过程诊断"
description: 精读 OpenAI Trace grading 方法，分析结构化轨迹评分如何用于定位 Agent Skill 的行为差异与回归。
---

# 精读 03｜OpenAI Trace grading：从结果分数走向过程诊断

> Trace grading 的核心价值不是增加一个总分，而是把 Agent 的决策、工具调用和中间步骤变成可定位、可聚合的评测对象。

| 项目 | 内容 |
| --- | --- |
| 系列位置 | 行业与专家精读 · 03 |
| 原文机构 | OpenAI |
| 主要资料 | Trace grading / Working with evals / Introducing AgentKit |
| 验证状态 | 资料研究 |
| 资料快照 | 2026-07-28 |

<div class="source-note">
  <p><span class="evidence-label">独立研究</span>本文概括 OpenAI 官方资料并给出本站分析，不代表 OpenAI 的观点。</p>
  <p><strong>主要来源：</strong><a href="https://developers.openai.com/api/docs/guides/trace-grading">Trace grading</a>、<a href="https://developers.openai.com/api/docs/guides/evals">Working with evals</a>、<a href="https://openai.com/index/introducing-agentkit/">Introducing AgentKit</a>。</p>
</div>

## 为什么读这组资料

只看最终答案可以知道任务有没有完成，却经常不知道：

- Agent 在哪一步开始偏离
- Skill 是否改变了工具选择
- 错误来自模型判断、工具返回还是流程编排
- 一次修改修复 Outcome 时是否引入了危险步骤

OpenAI 将 Trace grading 描述为：对 Agent 端到端 Trace 中的决策、工具调用和推理步骤赋予结构化分数或标签，用于评价正确性、质量和约束遵循，并在多条样本上发现回归或验证改进。[来源：Trace grading](https://developers.openai.com/api/docs/guides/trace-grading)

## 原文提供的工作模型

```text
Agent Workflow
      ↓
Trace：决策 + Tool Calls + 中间结果
      ↓
Grader：结构化分数 / 标签
      ↓
Trace Eval Run
      ↓
聚合比较、发现错误、定位回归
```

与黑盒 Outcome Eval 相比，Trace Eval 提供了更多“为什么成功或失败”的证据。官方流程包括选择 Workflow Trace、创建 Grader，并通过 Eval Run 按模型、时间或工具调用等条件评价一组 Trace。

## 精华一：从“是否成功”深入到“哪里出错”

假设两个 Agent 都没有完成任务：

- A 在第一步选择了错误工具。
- B 选择正确工具，但没有处理工具返回的错误。

如果只有 Outcome 分数，两者都是 0；如果有结构化 Trace 标签，就能把失败分成路由、参数、错误恢复或停止条件等不同类型。

对 Skill Evaluation 来说，差异可以进一步落在：

| 观察点 | 要回答的问题 |
| --- | --- |
| Skill 加载 | 应触发时是否真的进入上下文？ |
| Reference 读取 | Agent 是否在需要时加载了关键资料？ |
| Tool 调用 | Skill 是否改善了工具和参数选择？ |
| 关键里程碑 | 必要检查、审批或验证有没有执行？ |
| 禁止行为 | 是否绕过测试、越权或产生危险副作用？ |
| 停止条件 | 完成后是否继续无效操作？ |

## 精华二：Trace 适合做诊断维度，不应成为唯一真相

严格要求一条固定的参考轨迹容易产生脆弱 Grader。Agent 可能通过另一条合法路径完成任务，也可能用“看起来正确”的步骤掩盖错误结果。

因此更合理的组合是：

```text
Outcome Grader
检查真实最终状态

+ Trace Grader
检查必要里程碑和禁止行为

+ Human Review
抽查新路径、争议样本和 Grader 偏差
```

**技术分析：** Trace 更适合回答“为什么变好或变坏”，Outcome 更适合回答“事情是否真的完成”。两者缺一不可。

## 精华三：Trace 数据可以把失败转成回归资产

当一批 Trace 被标记为错误工具、遗漏验证或危险行为后，可以：

1. 找出重复失败模式。
2. 修改 Skill 的描述、流程或资源。
3. 将代表性失败固化为 Eval Case。
4. 对新旧 Skill 运行同一批 Case。
5. 比较 Outcome 与 Trace 标签是否同时改善。

这让 Skill 优化从“修改文字后再试一次”，变成可重复的失败分类和回归循环。

## 我的分析：Trace grading 不能单独证明 Skill Lift

即使加载 Skill 后 Trace 更好，也不能自动归因给 Skill。仍需保持其他条件一致：

```text
Run A = 固定系统 + without_skill
Run B = 固定系统 + with_skill
```

两组需要使用相同 Task、环境、工具、预算和 Grader。否则 Trace 差异可能来自模型版本、Harness 编排或权限变化。

还要避免三个常见陷阱：

### 只奖励“看起来遵循流程”

Agent 完成了所有规定步骤，但最终文件仍然错误。此时 Trajectory 不能替代 Outcome。

### 把参考路径写成唯一正确答案

过于细粒度的顺序检查会惩罚合法创新。优先定义必须发生的里程碑、禁止发生的行为和最终状态。

### Grader 读取了不应知道的信息

如果 Grader 能看到组别名称、Skill 版本或预期结论，就可能产生评价偏差。比较两组开放质量时应考虑盲评。

## 重要的产品生命周期说明

截至资料快照日期，OpenAI 的 `Working with evals` 官方页面说明旧 Evals Platform 正在弃用：计划于 **2026-10-31** 对现有用户转为只读，并于 **2026-11-30** 关闭。`Introducing AgentKit` 页面也在 2026-06-03 的更新中说明 Agent Builder 与 Evals 产品进入收尾阶段。

这不影响 Trace grading 作为方法的价值，但会影响具体实现选型：

- 不应把专题中的长期方法论绑定到一个正在变化的产品 UI。
- 实际接入前需要重新检查官方迁移路径和当前支持范围。
- Eval Case、Trace Schema 和 Grader 应尽量保持可导出、可版本化。

**技术分析：** “方法仍然有效”和“某个产品入口长期可用”是两个不同结论。精读文章需要同时记录方法价值与时间敏感边界。

## 可直接迁移到 Skill Eval 的设计

- 为 Trace 建立稳定、结构化的事件模型
- 给工具选择、参数、错误恢复和停止条件定义标签
- 分开保存原始 Trace 与聚合得分
- 用 Outcome 验证真实完成状态
- 对 `without / old / current` 使用同一套 Grader
- 读取失败 Trace，判断该修 Skill 还是修 Eval
- 把新失败转成 Regression Case
- 对安全关键步骤设置硬约束，对普通路径保留多解空间

## 对本专题的结论

OpenAI Trace grading 补上了 Outcome 分数和行为原因之间的缺口：

```text
Outcome 告诉我们“结果怎样”
Trace 告诉我们“过程发生了什么”
配对 Baseline 才能回答“是不是 Skill 造成的差异”
```

因此，它适合作为 Agent Skill Evaluation 的诊断层，而不是独立的有效性证明。

## 延伸阅读

- [OpenAI：Trace grading](https://developers.openai.com/api/docs/guides/trace-grading)
- [OpenAI：Working with evals](https://developers.openai.com/api/docs/guides/evals)
- [OpenAI：Introducing AgentKit](https://openai.com/index/introducing-agentkit/)
- [Activation、Outcome、Trajectory 三层评价]({{ '/evaluation/activation-outcome-trajectory/' | relative_url }})

