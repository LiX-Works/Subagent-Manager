# Subagent Manager

[English](README.md) · **简体中文** · [开始使用](#开始使用) · [工作指南](#工作指南)

Subagent Manager 是一个 Codex Skill，帮助主代理判断**哪些工作值得委派、该交接哪些材料、怎样核验结果**。小任务由主代理直接处理。需要并行推进、单独梳理大量材料或独立复核时，再交给子代理。

我把日常使用 Codex 的协作方法整理成了这个 Skill，尤其适合需要同时查论文、读代码、核对数据的研究任务。

<picture>
  <source media="(max-width: 640px)" srcset="assets/workflow.zh-CN-compact.png">
  <img src="assets/workflow.zh-CN.png" alt="主代理分配任务，必要时请子代理独立复核，再核验子代理交回的证据。相互独立的任务可以并行，中断后只继续未完成的工作。" width="1440">
</picture>

## 这组实验数据能说明什么？

假设你正在对照一批实验记录核查论文。初稿里写着“涂层使传感器信号提高了 20%”。百分比算得没错。一个子代理在整理实验记录时，发现初稿漏掉了一个细节。

| 测量条件 | 信号 | 测量仪器 |
|---|---:|---|
| 涂覆前 | 10 mV | A |
| 涂覆后 | 12 mV | B |

主代理可以把原始读数和实验步骤交给另一个子代理，先不透露初稿的结论，请它独立评估。**仅凭这两次测量，能分辨出涂层的作用吗？**

复核者指出，测量仪器也换了。主代理回到原始记录核对仪器编号，再据此修改初稿。

> 实测信号从 10 mV 升至 12 mV。由于两次测量使用了不同的仪器，仅凭这组数据还无法确定有多少增幅来自涂层。

复核者还可以建议补做对照，例如在其他条件一致时，用同一台仪器测量涂覆前后的信号。[科研核验指南](../skills/subagent-manager/references/scientific-verification.md) 也介绍了如何检查文献引用、仿真、代码和图表。

## 主代理如何协调工作

- **交接证据。** 子代理可以在独立的上下文中通读论文或排查测试日志，带回相关段落和准确位置。需要独立判断时，主代理提供原始证据和反例，避免暗示答案。
- **安排先后。** 互不依赖的检查可以并行。同一份文件一次只交给一个代理修改。复核可以等材料齐备后再开始。
- **核验结果。** 主代理回到原文、数据或可复现的测试，核对关键判断。两个代理意见相左时，先找能区分两种解释的证据。
- **从中断处继续。** 先检查已保存的成果，确认上次操作是否已经生效。保留核验通过的部分，尽量由原来的子代理继续完成余下的工作。

## 子任务需要多高的思考强度？

这套配置保留你选择的主代理模型，原生子代理默认使用 **GPT-6.3 Astra**。每项任务的思考强度取决于其中最难的判断。

| 思考强度 | 任务示例 |
|---|---|
| `medium` | 按固定规则导出指定列，逐行与原始数据核对。 |
| `xhigh` | 实现算法、分析数据，或判断文献是否支持某个具体论断。这是常用的默认档。 |
| `max` | 核对存在争议的推导，或审查可能改变主要结论的假设。 |

你可以根据可用模型[调整配置和思考强度](customization.md)。Skill 沿用当前速度设置，Fast 模式可选。

## 开始使用

只要你的 Codex 可以调用内置子代理，就能使用这套流程。Skill 和参考文档以英文编写，Codex 可以按你偏好的语言回复。

1. 将 `skills/subagent-manager/` 整个文件夹复制到项目的 `.agents/skills/` 或个人目录 `$HOME/.agents/skills/`，选一处即可。如果已有自定义版本，请先比较差异再更新。
2. 在任务中写上 `$subagent-manager`。安装细节见 [官方 Skill 指南](https://learn.chatgpt.com/docs/build-skills)。

手头有初稿和参考文献时，可以把下面的路径换成自己的，直接发给 Codex。

```text
请用 $subagent-manager 对照 ./sources/ 里的论文，核查 ./draft.md。
适合独立复核的部分可以交给子代理。不要修改原文件。

逐条核对关键论断，找到依据时请注明页码、图号或表号。
标明缺失的文献，以及限制结论适用范围的实验条件。
如果初稿的说法超出证据支持的范围，请给出建议改写。
```

## 工作指南

- [核心规则](../skills/subagent-manager/SKILL.md) 和 [委派判断](../skills/subagent-manager/references/delegation.md) 介绍哪些任务值得分工。
- [模型设置](../skills/subagent-manager/references/native-models.md) 和 [上下文交接](../skills/subagent-manager/references/context-handoff.md) 说明何时共享历史，何时让子代理独立判断。
- [任务管理与恢复](../skills/subagent-manager/references/execution-management.md) 介绍如何处理修正、取消和中断。也可以用 [练习场景](../skills/subagent-manager/references/experience.md) 检查自己的配置。

<details>
<summary>可选的视频分析和网络检索工具</summary>

只有在你明确要求时，主代理才会调用[外部工具](../skills/subagent-manager/references/external-agents.md)。各客户端需要分别配置并登录。只向服务商提供你允许分享的材料。

- [通过 AGY 使用 Gemini](../skills/subagent-manager/references/google.md) 分析视频和关键帧。配套脚本需要 PowerShell 7。
- [Grok CLI](../skills/subagent-manager/references/grok.md) 可用于追溯原帖和讨论串。[用量提醒](../skills/subagent-manager/references/grok-budget.md) 默认关闭。
- 也可选用 [Windows 代理脚本](windows-proxy/README.md) 为单次命令设置代理。

需要多源检索时，还可以搭配 [agent-search-booster](https://github.com/LiX-Works/agent-search-booster) 使用。

</details>

<details>
<summary>早期多模型分工示意图</summary>

下图记录了早期按角色分配不同模型的方案。当前默认配置见上文。

<img src="assets/subagent-manager-overview.png" alt="早期配置由 Sol 担任主代理，Astra 参与复核，Luna 并行执行任务，还可按需接入 Gemini 和 Grok。" width="1600">

</details>

[发行版本](https://github.com/LiX-Works/Subagent-Manager/releases) · [MIT 许可证](../LICENSE)
