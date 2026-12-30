# Subagent Manager

**English** · [简体中文](README.zh-CN.md)

Subagent Manager is a Codex skill that helps the lead agent decide **when to delegate, what context to share and how to verify the result**. The lead handles small tasks directly. It brings in subagents when parallel work, a separate context or an independent judgment would help.

I built this skill around the way I use Codex in my daily work, especially when a research question spans papers, code and data.

## What can the experiment actually tell us?

Imagine a draft claims that a coating increased a sensor’s signal by 20%. The arithmetic checks out. Then a subagent looking through the lab notes finds a detail missing from the draft.

| Measurement | Signal | Instrument |
|---|---:|---|
| Before coating | 10 mV | A |
| After coating | 12 mV | B |

The lead gives a second subagent the measurements and protocol, leaving out the draft’s conclusion. The reviewer considers the evidence independently. **Can these two readings isolate the effect of the coating?**

The lead checks the instrument IDs against the original notes and revises the claim.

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

Codex's built-in subagents are enough to start:

1. Copy the `skills/subagent-manager/` folder into `$HOME/.agents/skills/` or your project's `.agents/skills/`. Choose one location, and compare any customized rules before replacing an existing copy.
2. Mention `$subagent-manager` in a task, or let Codex select it from context. If the Skill does not appear, restart Codex. See the [official Skill guide](https://learn.chatgpt.com/docs/build-skills).
3. Try a task and let the lead decide what to delegate:

```text
Use $subagent-manager to help review this technical plan.

The background materials are in ./materials/.
Extract the required fields and verify their source locations.
Determine which parts are worth delegating to subagents, and specify the
appropriate model, effort, and context handoff for each assignment.
The main agent should continue the core analysis and handle final review.
```

## Optional integrations

Codex’s built-in subagents are enough for the core workflow. External tools run only when you explicitly request them and authorize the material they can receive.

- [Gemini via AGY](../skills/subagent-manager/references/google.md) can inspect video and individual frames. The supplied wrapper requires PowerShell 7.
- [Grok CLI](../skills/subagent-manager/references/grok.md) can trace original posts and discussions. [Usage reminders](../skills/subagent-manager/references/grok-budget.md) are off by default.

Each client needs its own setup and sign-in. A [Windows proxy helper](windows-proxy/README.md) is available for individual CLI calls.

## Adapting and documentation

Adjust model tiers, effort levels, and Grok budgets to your own access, tools, and schedule.

| Topic | Reference |
|---|---|
| Delegation decisions, handoffs, and review rules | [SKILL.md](../skills/subagent-manager/SKILL.md) |
| Model candidates, effort levels, and benchmark limits | [Model selection](../skills/subagent-manager/references/native-models.md) |
| Consultation, execution, review, nesting, and recovery | [Task handoffs](../skills/subagent-manager/references/delegation.md) |
| Environment checks and configurable defaults | [Customization](customization.md) |
| Practical notes and the background of revisions | [Experience notes](../skills/subagent-manager/references/experience.md) |

Use it on its own or with [agent-search-booster](https://github.com/LiX-Works/agent-search-booster) for multi-source research. See [Releases](https://github.com/LiX-Works/subagent-manager/releases) for updates. Released under the [MIT license](../LICENSE).

<details>
<summary>Earlier multi-model setup (diagram)</summary>

This diagram shows an earlier configuration that assigned different models to different roles. The current defaults are listed above.

<img src="assets/subagent-manager-overview.png" alt="Earlier configuration with a Sol lead, Astra reviewers, parallel Luna workers and optional Gemini and Grok tools." width="1600">

</details>
