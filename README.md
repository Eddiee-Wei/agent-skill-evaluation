# Agent Skill Evaluation

> Methods, benchmarks, tools, and experiments for evaluating Agent Skills.

🌐 **在线阅读（发布后）：** [Agent Skill Evaluation](https://eddiee-wei.github.io/agent-skill-evaluation/)

这个项目研究如何判断一个 Agent Skill 是否真正、稳定且值得成本地改善了 Agent。

## 当前内容

- [研究提纲](OUTLINE.md)
- [Alibaba skill-up：从评测到持续演进](case-studies/alibaba-skill-up.md)
- [资料索引](SOURCES.md)
- [引用、署名与研究边界](ATTRIBUTION.md)

## 核心问题

在模型、Agent Engine、工具、权限和任务保持一致时：

- 加载 Skill 后，任务结果是否改善？
- Skill 是否在正确场景触发？
- Agent 是否正确遵循 Skill，而不是偶然得到正确答案？
- 改善是否能跨运行、模型和 Engine 重复？
- 提升是否值得额外的 Token、时间和成本？
- Skill 是否引入新的安全风险或回归？

## 状态

项目刚刚建立。Alibaba `skill-up` 案例已经形成第一版，其余章节先保留研究位置，后续通过论文阅读和可复现实验逐步补充。

## 独立性

这是独立研究与学习项目，不是 Alibaba、Anthropic 或其他被讨论组织的官方文档，也不代表其立场。项目名称与商标归各自权利人所有。引用规则见 [ATTRIBUTION.md](ATTRIBUTION.md)。
