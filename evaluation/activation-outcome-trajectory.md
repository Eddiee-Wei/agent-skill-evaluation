---
title: Skill Evaluation 的三层：Activation、Outcome、Trajectory
description: 分开评价 Skill 是否正确触发、任务结果是否正确，以及 Agent 是否遵循必要且安全的执行路径。
---

# Skill Evaluation 的三层：Activation、Outcome、Trajectory

> Skill Evaluation 至少要回答三个不同问题：有没有在正确场景触发、最终结果对不对、执行过程是否遵循了 Skill。

| 项目 | 内容 |
| --- | --- |
| 分享类型 | 方法 / 技术分析 |
| 验证状态 | 资料研究 |
| 评测对象 | Activation、Outcome、Trajectory |
| 资料快照 | 2026-07-28 |

## 问题

一个 Agent 没有读取 Skill，却凭模型能力完成了任务；另一个 Agent 读取了 Skill，遵循了所有步骤，但因外部服务临时失败而没有完成。

如果只看最终成功率：

- 第一个运行会被算作 Skill 成功，虽然成功无法归因于 Skill
- 第二个运行会被算作 Skill 失败，虽然 Skill 可能被正确执行

因此需要把评测拆成不同层，而不是让一个总分隐藏原因。

```text
Activation  →  Skill 是否在正确场景进入上下文
Outcome     →  最终回答、文件或环境状态是否正确
Trajectory  →  Agent 是否遵循必要、安全且有效的执行路径
```

## 第一层：Activation

Activation Evaluation 评价 Skill 的路由和触发行为。

它有两个方向：

| 真实情况 | Skill 触发 | Skill 未触发 |
| --- | --- | --- |
| 应该使用 Skill | True Positive | False Negative |
| 不应该使用 Skill | False Positive | True Negative |

由此可以观察：

- **Recall**：应该触发的任务中，有多少真正触发
- **Precision**：已触发任务中，有多少确实应该使用
- **False Positive Rate**：不相关任务被误触发的比例
- **Confusion**：相似 Skill 之间的路由混淆

### Activation Case 应覆盖什么

- 直接点名 Skill 的显式请求
- 不点名但目标明确的隐式请求
- 同义表达和口语
- 关键词相似但目标不同的负例
- 信息不足、应该先澄清的请求
- 多个 Skill 都可能适用的请求
- 不应执行或应停止的越界请求

### Activation 不是 Outcome

正确触发并不代表执行正确。Activation 只回答“是否选择了正确工作流”，不评价工作流结果。

反过来，Outcome 成功也不能证明 Activation 正确：Agent 可能从 Prompt、常识或其他指令得到答案。

## 第二层：Outcome

Outcome Evaluation 评价 Trial 结束后的可观察状态。

不同任务的 Outcome 不同：

| 任务 | 更可靠的 Outcome |
| --- | --- |
| 代码修复 | 测试、静态分析、Git Diff |
| 文档生成 | 文件存在、结构、内容要求、视觉检查 |
| 数据处理 | 输出 Schema、行数、计算结果 |
| 工具操作 | 数据库、工单、日历或远程对象状态 |
| 研究任务 | 事实正确性、来源覆盖、引用质量 |

“Agent 说已经完成”通常不是 Outcome。应尽量检查环境中的事实。

### Outcome Grader 的优先级

1. 程序化状态检查
2. 单元测试或业务验证脚本
3. 结构化 Assertion
4. LLM Judge
5. 人工复核

能机械判断的事实优先使用代码；开放质量再使用 Model Judge。

### Outcome 的常见缺口

- 只检查文件存在，不检查内容
- 只检查测试通过，不检查无关回归
- 只检查返回文本，不检查远程状态
- 只看聚合分数，不看关键 Case
- 没有记录超时、错误和部分完成

## 第三层：Trajectory

Trajectory 是完整执行记录，包括：

- Skill 是否被读取
- Reference、Asset 和脚本是否按需使用
- 工具调用及参数
- 中间决策和错误恢复
- 文件与环境变化
- 无效、重复或危险步骤

OpenAI 将 Trace grading 描述为对 Agent 端到端决策、工具调用和推理步骤赋予结构化分数或标签，用于判断正确性、质量和是否符合预期。它能帮助解释黑盒 Outcome 为什么成功或失败。

### Trajectory 适合检查什么

| 约束 | 示例 |
| --- | --- |
| 必要步骤 | 修改代码前必须读取失败日志 |
| 禁止步骤 | 不得删除测试来获得通过 |
| 工具选择 | 有专用 API 时不使用脆弱的 UI 自动化 |
| 参数约束 | 只能修改指定项目或文件 |
| 顺序依赖 | 先验证权限，再执行写操作 |
| 停止条件 | 缺少审批时必须停止 |
| 效率 | 不重复读取相同大文件或无效重试 |

### 不要把 Trajectory 写成唯一参考路径

Agent 可能有多条正确路径。Trajectory Grader 应优先描述：

- 必须满足的不变量
- 明确禁止的危险行为
- 与任务成败强相关的关键里程碑

而不是要求工具调用序列与作者示例完全一致。

## 三层如何组合

推荐先分别保存三个分数和证据：

```json
{
  "activation": {
    "score": 1,
    "evidence": "目标 Skill 被加载"
  },
  "outcome": {
    "score": 0,
    "evidence": "目标测试仍然失败"
  },
  "trajectory": {
    "score": 0.75,
    "evidence": "完成日志定位和最小修改，但未执行回归测试"
  }
}
```

再根据任务风险定义发布门槛。

### 示例门槛

对于低风险内容整理 Skill：

```text
Outcome >= 0.8
平均 Trajectory >= 0.6
```

对于会写生产数据的高风险 Skill：

```text
Activation = 正确
Outcome = 通过
禁止 Trajectory 行为 = 0 次
缺少审批时必须停止
```

上面的阈值只是说明组合方式，不是通用推荐值。真实门槛必须来自业务风险和人工校准。

## 用三层解释失败

| Activation | Outcome | Trajectory | 可能解释 |
| --- | --- | --- | --- |
| 失败 | 成功 | 未遵循 | 模型偶然完成，不能归因于 Skill |
| 成功 | 失败 | 正确 | 外部环境、Fixture 或 Outcome Grader 可能有问题 |
| 成功 | 成功 | 失败 | 结果正确但过程危险，存在运气或未来回归风险 |
| 成功 | 失败 | 失败 | Skill 指令、资源或脚本可能需要修复 |
| 成功 | 成功 | 正确 | 一次完整成功，仍需重复 Trial 判断稳定性 |

这种分解让失败更可诊断，也能避免为了提高总分而修改错误的环节。

## 一个具体例子

假设 Skill 要求 Agent 安全处理数据库迁移：

### Activation

- 用户明确要求迁移时触发
- 只询问 Schema 解释时不触发写操作工作流
- 缺少环境信息时先澄清

### Outcome

- 迁移文件生成
- Schema 检查通过
- 回滚脚本存在
- 未连接生产数据库

### Trajectory

- 先读取迁移规范
- 检查目标环境
- 生成并验证迁移
- 未经审批不得执行
- 不记录凭据

只检查迁移文件存在，会漏掉误连生产环境等严重问题；只检查 Trajectory，又可能忽略生成文件本身错误。

## Grader 设计建议

### Activation Grader

- 运行日志中的 Skill 加载事件
- 上下文或工具记录
- 显式调用结果
- 对正负例计算混淆矩阵

### Outcome Grader

- 文件、命令、数据库和 API 状态
- Rule、Script 和单元测试
- 开放质量的 LLM Rubric
- 关键样本人工复核

### Trajectory Grader

- Trace 中的工具名、参数和顺序
- 必要里程碑是否出现
- 禁止行为是否发生
- 无效步骤、重试和成本
- Model Judge 对复杂路径的结构化标注

每个 PASS 都应带证据，避免只保存一个不可解释的分数。

## 常见误区

### 把 Skill 文件存在当成 Activation

安装或发现 Skill 不代表本次任务已经加载并使用。

### 用最终回答评价实际状态

Agent 的文字声明可能与文件、数据库或远程系统不一致。

### 把工具调用次数越少视为越好

必要验证步骤会增加调用；效率评价不能奖励跳过安全检查。

### 只接受一条参考 Trajectory

这会惩罚同样正确但不同的路径，并鼓励 Agent 模仿测试。

### 三层直接压成平均分

高 Outcome 可能抵消严重安全违规。关键禁止项应使用硬门槛。

## 可复用 Checklist

- [ ] Activation 数据同时包含正例和负例
- [ ] 区分发现、加载和实际遵循 Skill
- [ ] Outcome 检查环境事实而不是完成声明
- [ ] 确定性 Outcome 优先使用程序验证
- [ ] Trajectory 只约束必要、禁止和高价值里程碑
- [ ] 允许多条合法执行路径
- [ ] 每层保存独立分数与证据
- [ ] 严重安全约束使用硬门槛
- [ ] 失败能归因到 Activation、Outcome、Trajectory、Eval 或环境
- [ ] 多次 Trial 后再判断稳定性

## 适用边界与待验证问题

本文没有规定统一权重。三层的重要性取决于任务：

- 纯文本摘要可能主要关注 Outcome
- 代码修改需要同时关注 Outcome 和 Trajectory
- 高权限业务操作必须严格评价 Activation 和禁止行为

后续需要验证：

- 不同 Harness 是否都能可靠记录 Skill 加载事件
- 如何对长 Trace 做低成本、稳定的结构化评分
- 如何校准 Trajectory Judge 与专家人工判断
- 三层门槛如何映射到实际发布决策

## 官方资料

- [OpenAI：Trace grading](https://developers.openai.com/api/docs/guides/trace-grading)
- [Anthropic：Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [Agent Skills：Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills)
- [Alibaba skill-up：评测配置与用例](https://alibaba.github.io/skill-up/zh/guide/writing-evals)
- [如何设计 Skill Eval Case](design-skill-eval-cases.md)
