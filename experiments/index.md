---
title: 实验
---

# 04｜实验、回归与个人结论

> 当前处于实验设计阶段；不会用示例数字代替真实运行结果。

## 第一组计划

- 选择一个边界清晰、可以重复运行的 Skill
- 建立 `without / old / current` 三组
- 同一 Case 执行多次 Trial
- 分开评价 Activation、Outcome 和 Trajectory
- 对照 Rule、LLM Judge 与人工判断
- 同时记录 Token、耗时、工具调用和失败运行

## 最低复现要求

- 锁定 Skill、模型、Engine 和 Eval 配置版本
- 不提交凭据和含敏感信息的 Trace
- 保留失败运行，不只展示成功样本
- 明确事实、测量结果与解释性判断

实验前置方法见[如何设计 Skill Eval Case]({{ '/evaluation/design-skill-eval-cases/' | relative_url }})。
