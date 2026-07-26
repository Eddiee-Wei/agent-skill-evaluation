---
title: 研究提纲
---

# Agent Skill Evaluation 研究提纲

> 状态：项目骨架。章节先占位，后续按证据与实验逐步完成。

## 00｜问题定义

- 为什么“Agent 能完成任务”不等于“Skill 有效”
- Skill 作为实验干预：控制模型、Engine、工具、权限与任务
- `without_skill`、旧版本与其他 Skill 三类基线
- 从相关性走向可归因的能力增量

## 01｜Agent Skill 基础

- Agent Skill 的结构、发现与渐进式加载
- Skill、Prompt、Tool、MCP、Workflow 与 Plugin 的边界
- 指令、脚本、References 与 Assets 分别如何影响行为
- Skill 生命周期：设计、安装、触发、执行、评测、回归、发布

## 02｜评测任务与数据集

- 从真实用户任务采样
- 正常、边界、对抗、长尾与越界任务
- Fixtures、初始状态与期望最终状态
- 数据泄漏、Case 污染与测试集版本管理
- 训练集、开发集、回归集与保留集

## 03｜Activation Evaluation

- 应触发时的召回率
- 不应触发时的误触发率
- 相似 Skill 的路由混淆
- 多 Skill 组合与冲突
- `name`、`description` 与上下文对触发的影响

## 04｜Outcome Evaluation

- 最终回答、文件、代码与环境状态
- 任务完成率与部分完成度
- 约束满足、可用性与副作用
- 确定性验证、单元测试、状态检查与 Rubric

## 05｜Trajectory Evaluation

- 工具选择与参数
- 步骤顺序与依赖
- 必要步骤、无效步骤与危险步骤
- Reference 读取和脚本执行
- 单步、完整轨迹和多条合法路径

## 06｜Judge 设计与校准

- Code-based、Model-based 与 Human grader
- Pointwise、Pairwise 与 Reference-based 评价
- Rubric 的粒度、权重和可判定性
- LLM Judge 的偏差、位置效应与自我偏好
- 用人工标注校准 Judge

## 07｜稳定性与统计

- 重复运行和 Agent 随机性
- Mean、Stddev、置信区间与 Flaky Rate
- `pass@k` 与连续可靠性
- 配对比较、Bootstrap 与显著性
- 小样本阶段如何避免伪精确

## 08｜效率与成本

- Token、耗时、API 成本和工具调用次数
- Quality–Cost Frontier
- Skill 上下文成本与渐进式加载
- 成功率提升是否值得额外开销

## 09｜鲁棒性、泛化与可移植性

- Prompt 改写、输入规模与缺失信息
- 工具错误、噪声输出和环境变化
- 跨模型、跨 Agent Engine、跨语言
- Skill 对模型升级和 Runtime 变化的敏感性

## 10｜安全评测

- Prompt Injection 与恶意 Skill
- 权限越界、数据外泄和破坏性操作
- Skill 供应链、脚本执行与来源信任
- 多 Skill 指令冲突

## 11｜回归与持续演进

- 失败转化为 Regression Case
- Skill 修复与 Eval 修复的区分
- 旧版本快照、差异报告与发布门槛
- 本地 Inner Loop 与 CI
- 线上 Trace 回流

## 12｜工具与工程实现

- Alibaba skill-up
- Inspect AI
- LangSmith / AgentEvals
- Microsoft Agent Framework Evaluation
- Google Agent Evaluation
- OpenAI Evals 与 Trace Grading
- 自建最小 Skill Eval Harness

## 13｜Benchmark 与论文

- AgentIF：Agent 场景的复杂指令遵循
- τ-bench / τ²-bench：工具—Agent—用户交互
- ToolSandbox：有状态工具与动态里程碑
- TRAJECT-Bench：细粒度工具轨迹
- AgentBench / AgentBoard / GAIA
- Agentic Benchmark Checklist
- LLM-as-a-Judge 与评测可靠性

## 14｜案例研究

- Alibaba skill-up
- 不同类型 Skill 的 Eval 设计
- 文档型、编码型、工具型与业务流程型 Skill
- 失败案例与 Benchmark 失效案例

## 15｜实验计划

- 同一 Skill 的 `without / old / current` 三组比较
- Activation Precision / Recall 实验
- Outcome 与 Trajectory 评分一致性
- Rule、LLM Judge 与 Human Judge 对照
- 跨 Codex、Claude Code 等 Engine 的可移植性
- Skill Eval Suite 原型

## 内容状态

| 标记 | 含义 |
| --- | --- |
| `outline` | 已确定问题与边界 |
| `todo` | 已占位，尚未形成正文 |
| `v1 complete` | 已形成可阅读、可修订的第一版 |
| `experiment` | 有可复现材料，结论仍在验证 |
