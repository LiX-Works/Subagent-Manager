# Subagent Manager

[English](README.md) · **简体中文**

Subagent Manager 是一个 Codex Skill，帮助主代理判断**哪些工作值得委派、该交接哪些材料、怎样核验结果**。小任务由主代理直接处理。需要单独梳理大量材料，或希望有人独立判断时，再交给子代理。主代理负责最后的结论。

我把日常使用 Codex 的协作方法整理成了这个 Skill，尤其适合需要同时查论文、读代码、核对数据的研究任务。

## 主代理如何分工

- **让主线保持清晰。** 子代理可以通读长篇论文或排查测试日志，带回与问题直接相关的段落或失败记录，标明具体位置。
- **让复核者独立判断。** 把原始证据、约束和反例交给复核者，先不透露主代理倾向的结论。
- **核验结果。** 主代理回到原文、数据或可复现的测试，核对关键判断。两个代理意见相左时，先找能区分两种解释的证据。
- **避免相互覆盖。** 同一份文件一次只交给一个代理修改。互不依赖的任务可以并行，涉及同一份报告或数据表的改动按顺序进行。
- **中断后接着做。** 先核对已保存的成果，确认上次操作是否已经生效。保留核验通过的部分，尽量由原来的子代理继续完成余下的工作。

## 子任务需要多高的思考强度？

这套配置保留你选择的主代理模型，原生子代理默认使用 **GPT-6.3 Astra**。每项任务的思考强度取决于其中最难的判断。

| 思考强度 | 任务示例 |
|---|---|
| `medium` | 按固定规则导出指定列，逐行与原始数据核对。 |
| `xhigh` | 实现算法、分析数据，或判断文献是否支持某个具体论断。这是常用的默认档。 |
| `max` | 核对存在争议的推导，或审查可能改变主要结论的假设。 |

你可以根据可用模型[调整配置和思考强度](customization.md)。Skill 沿用当前速度设置，Fast 模式可选。

## 开始使用

用 Codex 内置的子代理就可以开始：

1. 将 `skills/subagent-manager/` 整个文件夹复制到 `$HOME/.agents/skills/` 或项目的 `.agents/skills/`，选一处即可。如果已有同名 Skill，先对比你改动过的规则再替换。
2. 在任务中提及 `$subagent-manager`，或由 Codex 根据上下文自动选用。如果 Skill 没有出现，重启 Codex。参见 [官方 Skill 指南](https://learn.chatgpt.com/docs/build-skills)。
3. 用一个任务试试，让主 Agent 自己决定委派什么：

```text
使用 $subagent-manager 协助核查这份技术方案。

参考资料位于 ./materials/ 目录。
提取指定字段并核对出处。
请判断哪些部分适合委派给子代理，并选择合适的模型、思考强度和上下文交接方式。
主 Agent 继续负责核心方案分析与最终核对。
```

## 可选扩展

核心流程只需 Codex 内置的子代理。只有在你明确要求使用外部工具、并允许向它提供相应材料时，才会调用。

- [通过 AGY 使用 Gemini](../skills/subagent-manager/references/google.md) 分析视频和关键帧。配套脚本需要 PowerShell 7。
- [Grok CLI](../skills/subagent-manager/references/grok.md) 可用于追溯原帖和讨论串。[用量提醒](../skills/subagent-manager/references/grok-budget.md) 默认关闭。

外部客户端需要分别配置并登录。也可选用 [Windows 代理脚本](windows-proxy/README.md) 为单次命令设置代理。

## 适配与文档索引

请根据你实际的权限、工具和时间安排，调整模型档位、思考强度和 Grok 额度。

| 主题 | 对应文档 |
|---|---|
| 委派判断、交接与验收规则 | [SKILL.md](../skills/subagent-manager/SKILL.md) |
| 模型候选、思考档位与评测局限 | [模型选择](../skills/subagent-manager/references/native-models.md) |
| 专家咨询、任务执行、独立复核、嵌套委派与中断恢复 | [任务交接](../skills/subagent-manager/references/delegation.md) |
| 环境检查与默认值调整 | [自定义规则](customization.md) |
| 实践记录与规则演进背景 | [经验记录](../skills/subagent-manager/references/experience.md) |

可以单独使用，也可以搭配 [agent-search-booster](https://github.com/LiX-Works/agent-search-booster) 做多源检索。版本更新见 [Releases](https://github.com/LiX-Works/subagent-manager/releases)，基于 [MIT 许可证](../LICENSE) 开源。

<details>
<summary>早期多模型分工示意图</summary>

下图记录了早期按角色分配不同模型的方案。当前默认配置见上文。

<img src="assets/subagent-manager-overview.png" alt="早期配置由 Sol 担任主代理，Astra 参与复核，Luna 并行执行任务，还可按需接入 Gemini 和 Grok。" width="1600">

</details>
