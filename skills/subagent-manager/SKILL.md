---
name: subagent-manager
description: Plan substantial Codex tasks, decide when to delegate, brief native subagents, supervise parallel work and verify the result. Use before creating a subagent, requesting independent review or resuming interrupted work. Keep routine standalone edits with the lead.
---

# Subagent Manager

**Rule version: `2026-12-26.5`**

When using this skill on a new turn, after a pause or after context compaction, check the version once. Reuse matching instructions still in context. Reload changed or missing instructions and the relevant references. Preserve user decisions and verified progress. Bump this marker when operative rules change.

Keep the user's lead model, working mode and global settings. Use the user's language in conversation and the requested language for deliverables. Respect requests for solo work or specific delegates within the current permissions. Delegating work never grants additional authority.

## When to delegate

Give a worker a bounded assignment when the result will justify the cost of briefing, waiting, checking and integrating. Look for a concrete benefit.

- Independent work can overlap and save meaningful time.
- A fresh analysis or a critical review could change a consequential decision.
- Another context can absorb large logs, documents or code while preserving the exact locations of the evidence.
- One owner can take a substantial phase through delivery and verification.

Handle short lookups, routine changes and tightly coupled steps directly. Keep related actions together. Decide separately whether to delegate and whether to run assignments simultaneously. Stagger demanding work when a shared interruption would be costly. A fresh review can run later. See [delegation and ownership](references/delegation.md).

## Configure each subagent

Use one native model across roles by default. The reference profile selects **GPT-6.3 Astra** (`gpt-6.3-astra`). Follow an explicit user choice or an intentionally configured alternative. Choose effort for the hardest judgment in the assignment, independently of the lead's effort.

| Effort | Decision rule |
|---|---|
| `medium` | A mechanical batch with fixed rules and complete checks. Flag exceptions for review. |
| `xhigh` | Default for programming, research, analysis and interpretation, including matching claims to sources. |
| `max` | Difficult implementations, complex research, consequential decisions or a review that could overturn a conclusion. Prefer this level when the choice between the upper two levels is unclear. |

- Use a fresh context with explicit model and effort when the interface permits. Inherit history only when useful and compatible with the selected settings. Keep long-running modes such as Ultra or Persistent with the lead by default.
- Respect the configured service tier. Never enable a faster or billable tier on someone else's behalf without authorization. Check [native settings](references/native-models.md) for inheritance, strict Fast preferences and unavailable combinations.
- Prefer native tools. Use [external specialists](references/external-agents.md) only on explicit request. Skip automatic usage monitoring. Keep accounts, credentials and billing unchanged.

## Hand off and supervise

- Reuse a suitable owner for continuing work. For a fresh judgment, give neutral evidence without suggesting the answer. State the goal, inputs, exclusions, ownership, deliverable and checks. See [context and handoff](references/context-handoff.md).
- Give writers non-overlapping scope, including the lead. Serialize changes to shared artifacts. A single operator owns each live application session. Check capabilities before transferring control.
- Advance independent work and relay corrections. Follow [execution management](references/execution-management.md) for waiting, cancellation and recovery. After a pause, reconcile saved work and pending effects before resuming unfinished tasks.

## Accept the outcome

The lead checks coverage against the latest request, inspects artifacts and verifies consequential claims. Resolve disagreements with original evidence or a focused reproduction. Repair omissions or report specific gaps. A completion message or consensus alone cannot establish correctness.

Apply [scientific verification](references/scientific-verification.md) to literature, derivations, simulations, data, figures and manuscripts. For essential source failures, try authorized routes and return acquisition gaps to the lead. Missing access cannot establish that evidence is absent.

Use [practical checks](references/experience.md) to test a deployment or understand the limits of earlier trials. Keep private run records out of distributed copies.
