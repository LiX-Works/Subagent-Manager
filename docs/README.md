# Subagent Manager

**English** · [简体中文](README.zh-CN.md) · [Getting started](#getting-started) · [Workflow guides](#workflow-guides)

Subagent Manager is a Codex skill that helps the lead agent decide **when to delegate, what context to share and how to verify the result**. The lead handles small tasks directly. It brings in subagents when parallel work, a separate context or an independent judgment would help.

I built this skill around the way I use Codex in my daily work, especially when a research question spans papers, code and data.

<picture>
  <source media="(max-width: 640px)" srcset="assets/workflow-compact.png">
  <img src="assets/workflow.png" alt="The lead assigns tasks, requests independent review when useful and checks the evidence returned by subagents. Independent tasks can run in parallel. After a pause, only unfinished work resumes." width="1440">
</picture>

## What can the experiment actually tell us?

Suppose you’re checking a manuscript against a set of lab notebooks. The draft says a coating increased a sensor’s signal by 20%. The arithmetic checks out. A subagent tracing the readings back to the notebooks spots a detail missing from the draft.

| Measurement | Signal | Instrument |
|---|---:|---|
| Before coating | 10 mV | A |
| After coating | 12 mV | B |

The lead gives a second subagent the measurements and protocol, leaving out the draft’s conclusion. It asks the reviewer, **“Can these two readings isolate the effect of the coating?”**

The reviewer flags the change of instrument. The lead checks the instrument IDs in the original notes and revises the claim.

> The measured signal rose from 10 to 12 mV. The instrument also changed, so these readings alone cannot establish how much of the increase came from the coating.

The reviewer can suggest a control, such as repeating both measurements on the same instrument under matched conditions. The [scientific verification guide](../skills/subagent-manager/references/scientific-verification.md) covers similar checks for citations, simulations, code and figures.

## How the lead coordinates work

- **Hand off the evidence.** A subagent can read a long document or test log in its own context and return the relevant passages with exact locations. For an independent assessment, the lead supplies the original evidence and counterexamples without suggesting an answer.
- **Decide what can run together.** Independent checks can overlap. Each shared file has one writer at a time. A review can wait until the evidence is ready.
- **Check the result.** The lead verifies key claims against sources, data or a reproducible test. If two agents disagree, it looks for evidence that could settle the question.
- **Resume only unfinished work.** After an interruption, the lead checks saved outputs and pending actions, keeps verified work and reconnects with available subagents.

## How much reasoning does a task need?

The included configuration keeps your chosen lead model and uses **GPT-6.3 Astra** for native subagents. The lead chooses reasoning effort according to the hardest decision in each assignment.

| Effort | Example assignment |
|---|---|
| `medium` | Export a fixed set of columns and check every row against the source. |
| `xhigh` | Implement a method, analyze data or judge whether a paper supports a specific claim. This is the usual starting point. |
| `max` | Resolve a disputed derivation or review an assumption that could change the main conclusion. |

You can [adapt the model and effort levels](customization.md) to your setup. The skill keeps your current service tier. Fast mode is optional.

## Getting started

You need Codex with access to native subagents. The skill and its guides are in English. Codex can reply in your preferred language.

1. Copy the entire `skills/subagent-manager/` folder into your project’s `.agents/skills/` or your personal `$HOME/.agents/skills/`. Choose one location. If you already have a customized copy, compare it before updating.
2. Mention `$subagent-manager` in a request. See the [official skills guide](https://learn.chatgpt.com/docs/build-skills) for installation details.

Try this example with a draft and its source documents. Adjust the paths to match your project.

```text
Use $subagent-manager to review ./draft.md against the papers in ./sources/.
Delegate independent checks where useful. Leave the files unchanged.

For each key claim, cite the relevant page, figure or table if available.
Flag missing sources and any conditions that limit the claim.
Suggest revised wording where the draft goes beyond the evidence.
```

## Workflow guides

- [Core rules](../skills/subagent-manager/SKILL.md) and [delegation decisions](../skills/subagent-manager/references/delegation.md) explain which tasks benefit from another agent.
- [Model settings](../skills/subagent-manager/references/native-models.md) and [context handoffs](../skills/subagent-manager/references/context-handoff.md) cover when to share history and when to start fresh.
- The [supervision and recovery guide](../skills/subagent-manager/references/execution-management.md) covers corrections, cancellation and interrupted work. [Practice scenarios](../skills/subagent-manager/references/experience.md) let you test your setup.

<details>
<summary>Optional tools for video and web research</summary>

The lead uses [external specialists](../skills/subagent-manager/references/external-agents.md) only on explicit request. Each client needs its own setup and sign-in. Share only the material you authorize for that provider.

- [Gemini via AGY](../skills/subagent-manager/references/google.md) can inspect video and individual frames. The supplied wrapper requires PowerShell 7.
- [Grok CLI](../skills/subagent-manager/references/grok.md) can trace original posts and discussions. [Usage reminders](../skills/subagent-manager/references/grok-budget.md) are off by default.
- A [Windows proxy helper](windows-proxy/README.md) is available for individual CLI calls.

For multi-source searches, you can also pair this skill with [agent-search-booster](https://github.com/LiX-Works/agent-search-booster).

</details>

<details>
<summary>Earlier multi-model setup (diagram)</summary>

This diagram shows an earlier configuration that assigned different models to different roles. The current defaults are listed above.

<img src="assets/subagent-manager-overview.png" alt="Earlier configuration with a Sol lead, Astra reviewers, parallel Luna workers and optional Gemini and Grok tools." width="1600">

</details>

[Releases](https://github.com/LiX-Works/Subagent-Manager/releases) · [MIT license](../LICENSE)
