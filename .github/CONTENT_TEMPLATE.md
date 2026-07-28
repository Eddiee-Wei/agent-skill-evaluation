# Agent Skill Evaluation 技术分享模板

> 用一句话写出本文最重要、可被验证或反驳的结论。

| 项目 | 内容 |
| --- | --- |
| 分享类型 | 专题基础 / 方法 / 实验 / 技术分析 |
| 验证状态 | 已实践 / 部分验证 / 资料研究 / 待验证 |
| 评测对象 | Skill / Description / Outcome / Trajectory / Judge / Harness |
| 资料快照 | YYYY-MM-DD |

## 问题

- 这篇内容要回答哪个 Agent Skill Evaluation 问题？
- 为什么普通 Agent Eval 的结论不能直接回答它？

## 评测对象与控制变量

- 主要实验变量是什么？
- 哪些模型、Harness、工具、权限、环境和任务条件需要固定？
- Baseline 是 `without_skill`、旧版本还是另一个 Skill？

## 方法或工作机制

说明 Case、Fixture、运行方式、Grader 和结果聚合方法。

## 我的理解 / 实践观察

明确标记内容性质：

- **技术分析**：基于资料形成的解释或判断。
- **实践观察**：亲自运行后记录的现象、数据和失败。

不要把尚未执行的测试写成实践经验。

## Case、Baseline 与 Grader

| 项目 | 设计 |
| --- | --- |
| Case | |
| Baseline | |
| Grader | |
| 重复次数 | |
| 成本指标 | |

## 结果或可验证判断

- 给出数据、产物、Trace 或相邻来源。
- 说明什么结果会推翻当前判断。
- 没有实际运行时，将本节标记为“待验证”，不要制造示例数据。

## 常见误区与踩坑

- 哪些失败来自 Skill？
- 哪些失败可能来自 Case、Fixture、Judge、Harness 或环境？

## 可复用 Checklist

- [ ] 评测对象和控制变量明确
- [ ] 有合理 Baseline
- [ ] Case 来自真实任务并覆盖边界
- [ ] Grader 检查的要求能从任务描述中推导
- [ ] 同时检查 Outcome 和必要的 Trajectory
- [ ] 记录 Token、耗时和失败运行
- [ ] 结论区分官方事实、技术分析、实践观察和待验证项

## 适用边界与待验证问题

- 结论适用于哪些 Skill、模型和 Agent Harness？
- 哪些变量尚未覆盖？
- 下一步最小实验是什么？

## 官方资料

- 官方仓库、规范、文档或论文
- 版本、Tag、Commit 或资料快照日期
- 可复现实验材料

> 如果正文以解读某篇外部文章为主，请改用 `READING_TEMPLATE.md`，不要把精读文章硬套进实验模板。
