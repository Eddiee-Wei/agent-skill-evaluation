---
title: 什么是 Agent Skill
description: 从结构、加载机制和能力边界理解 Agent Skill，以及它与 Prompt、Tool、MCP、Workflow 和 Plugin 的区别。
---

# 什么是 Agent Skill

> Agent Skill 不是一段更长的 Prompt，也不是一个工具接口；它是把专项知识、执行步骤和配套资源封装成可发现、可按需加载、可版本化能力的开放格式。

| 项目 | 内容 |
| --- | --- |
| 分享类型 | 专题基础 / 技术分析 |
| 验证状态 | 资料研究 |
| 核心对象 | Skill 结构、加载机制、能力边界 |
| 资料快照 | 2026-07-28 |

## 为什么需要 Skill

通用模型能解决很多问题，但真实工作经常依赖模型默认不知道的上下文：

- 团队约定和业务规则
- 一套必须按顺序执行的流程
- 专用脚本、模板或检查工具
- 只在特定任务下才需要加载的大量参考资料
- 安全边界、审批规则和失败处理方式

把这些内容全部塞进每次 Prompt，既浪费上下文，也难以复用和维护。Agent Skills 官方说明将 Skill 定义为一种轻量、开放的能力扩展格式：一个目录至少包含 `SKILL.md`，还可以附带脚本、参考资料和静态资源。[来源：Agent Skills Overview](https://agentskills.io/home)

```text
my-skill/
├── SKILL.md          # 元数据 + 核心指令
├── scripts/          # 可选：确定性或重复执行的代码
├── references/       # 可选：按需读取的详细资料
└── assets/           # 可选：模板、图片、Schema 等资源
```

`SKILL.md` 使用 YAML Front Matter 描述 `name` 和 `description`，正文则告诉 Agent 如何完成任务。规范还定义了可选的 `license`、`compatibility`、`metadata` 和实验性的 `allowed-tools` 等字段。[来源：Agent Skills Specification](https://agentskills.io/specification)

## Skill 如何进入 Agent 的工作过程

Agent Skills 采用渐进式加载：

```text
Discovery
只看到 name + description
        ↓
Activation
任务匹配后读取完整 SKILL.md
        ↓
Execution
按需运行 scripts、读取 references、使用 assets
```

这三个阶段决定了 Skill Evaluation 不能只检查最终产物：

| 阶段 | 可能失败的地方 | 可以观察什么 |
| --- | --- | --- |
| Discovery | Skill 没有被暴露给 Agent | 可用 Skill 列表、元数据 |
| Activation | 应触发时没触发，或不该触发时误触发 | 加载事件、Precision / Recall |
| Execution | 已加载但没有遵循关键步骤 | Trace、工具调用、文件读取 |
| Outcome | 步骤看似正确但结果错误 | 最终文件、测试、数据库或业务状态 |

**技术分析：** Skill 的价值不只是“给模型更多文字”，而是把相关信息放在正确时间进入上下文，并把可重复工作交给合适的资源。因此，触发质量、执行遵循和最终结果都是能力的一部分。

## Skill 里不同资源分别解决什么问题

| 资源 | 适合承载 | 不适合承载 |
| --- | --- | --- |
| `name` / `description` | Skill 是什么、什么时候触发 | 大量执行细节 |
| `SKILL.md` 正文 | 核心流程、决策规则、必要约束 | 很长的背景资料或重复代码 |
| `scripts/` | 确定性、重复、容易出错的机械操作 | 需要模型判断的开放任务 |
| `references/` | API、领域规则、长文档、边界说明 | 每次执行都必须知道的关键规则 |
| `assets/` | 模板、Schema、图片、示例文件 | 需要被当作指令遵循的内容 |

好的 Skill 会让模型负责判断，让脚本负责确定性执行，让 References 负责按需补充知识，而不是把所有内容堆进一个文件。

## Skill 与相邻概念的区别

| 概念 | 核心作用 | 与 Skill 的关系 |
| --- | --- | --- |
| Prompt | 为当前交互提供任务和上下文 | Skill 可以生成或补充 Prompt，但比单次 Prompt 更可复用 |
| Tool | 让 Agent 执行一个动作 | Skill 可以告诉 Agent何时、为何以及怎样组合使用 Tool |
| MCP | 标准化连接工具和外部上下文 | Skill 可以编排 MCP 提供的能力，但本身不是 MCP Server |
| Workflow | 定义任务步骤和分支 | Skill 可以表达 Workflow，也允许 Agent在边界内动态判断 |
| Plugin | 产品级能力包或扩展机制 | Plugin 可能同时包含 Skills、工具、应用和配置 |

一个简单判断方法是：

```text
Prompt 说明“这次要做什么”
Tool / MCP 提供“可以调用什么”
Workflow 描述“流程怎样流转”
Skill 封装“遇到这类任务时，Agent 应如何可靠完成”
```

这些概念可以组合，而不是互相替代。

## 一个最小示例

假设要制作“GitHub PR 评审”Skill：

```yaml
---
name: review-pull-request
description: Review a GitHub pull request for correctness, regressions, and missing tests.
---
```

正文可以要求先确认 Diff 范围、再阅读相关测试、按严重度输出发现；`scripts/` 可以放稳定的静态检查；`references/` 可以保存团队评审标准。

但目录存在不代表它有效。我们仍然不知道：

- 描述能否在正确请求下触发
- 它会不会抢占普通代码解释任务
- Agent 是否真的执行了关键检查
- 加载 Skill 后发现缺陷的能力是否优于无 Skill
- 更高质量是否值得额外 Token 和耗时

这正是下一章 [Agent Skill Evaluation]({{ '/evaluation/what-is-agent-skill-evaluation/' | relative_url }}) 要解决的问题。

## 什么不应该直接归因给 Skill

一次成功运行可能同时受到模型、Agent Harness、系统指令、工具、权限、环境和用户 Prompt 的影响。以下判断都需要谨慎：

- “Agent 成功了，所以 Skill 有效”
- “Agent 读取了 `SKILL.md`，所以它遵循了 Skill”
- “换了模型后分数提高，所以 Skill 改进有效”
- “某个 Agent 支持相同目录格式，所以行为一定一致”

格式兼容只能说明客户端能够发现和加载 Skill，不能保证不同 Harness 的上下文组织、工具策略和执行行为相同。

## 可复用 Checklist

- [ ] Skill 解决的是可重复出现的一类任务
- [ ] `description` 同时说明能力和触发边界
- [ ] 核心指令留在 `SKILL.md`，长资料按需拆到 `references/`
- [ ] 重复、确定性的工作优先封装为脚本
- [ ] 模板和静态资源放入 `assets/`
- [ ] 明确依赖、权限、兼容性和失败处理
- [ ] 为应触发、不应触发和边界任务准备评测 Case
- [ ] 不用单次成功代替配对 Evaluation

## 资料

- [Agent Skills Overview](https://agentskills.io/home)
- [Agent Skills Specification](https://agentskills.io/specification)
- [Best practices for skill creators](https://agentskills.io/skill-creation/best-practices)
- [How to add skills support to your agent](https://agentskills.io/client-implementation/adding-skills-support)

