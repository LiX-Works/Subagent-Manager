# Native model, effort and history

Start with the [reference profile](../SKILL.md#configure-each-subagent). Check the active tool definition and available models when deploying it or when capabilities change. The recommendations express a workflow preference. Benchmarks and model names cannot establish the correctness of a particular answer.

## Select a configuration

1. Identify the hardest decision the worker must make. A fixed export of specified columns can use `medium` if every row can be reconciled. If an exception needs interpretation, return its ID and the ambiguity. Keep the other verified rows.
2. Use `xhigh` for a typical implementation, a calculation using a specified method or a judgment about whether a citation supports a claim. A batch of such judgments still requires interpretation.
3. Use `max` for a disputed derivation, conflicting evidence that changes a decision or tightly coupled constraints with expensive failure modes. Settle shared assumptions before distributing dependent work.

Use the selected native model throughout unless the user specifies an alternative. The lead's effort does not cap a worker's effort. Do not change models solely for speed, an additional opinion or a different input format. Verify that the intended worker has access to the required tools and inputs.

## Match the context to the task

| Situation | Action when supported |
|---|---|
| A new judgment, a different configuration, or uncertain parent settings | Use `fork_turns: "none"` with the selected `model` and `reasoning_effort`. Supply the original evidence and constraints. |
| Shared history is useful and the inherited model and effort match | Use `fork_turns: "all"` and omit overrides that conflict with inheritance. Include the specific assignment. |
| The same owner can continue and prior exposure is appropriate | Send the change and the outstanding work to that owner. Preserve the accepted output. |

Use only fields accepted by the current runtime. Naming a model in a message cannot configure the call. When the lead is running in Ultra or Persistent mode, use a fresh brief for a bounded assignment instead of passing the mode down automatically.

If an explicit requirement cannot be met, explain which part is unavailable. Continue permissible work with the lead. Do not silently substitute another model, weaken a required check or claim that a requested delegate ran. A user can select another supported profile for their installation.

## Speed and verification

Preserve the current service tier by default. For an installation that explicitly requires Fast (1.5×) at every effort, select the advertised Fast option when the tool exposes one. Otherwise use a supported inheritance path from a confirmed preference. A session override takes precedence over a file default. Apply the same requirement to follow-ups.

If a required tier cannot be selected or inherited, leave the work with the lead. Never invent a speed argument or edit global configuration to satisfy the profile. Distinguish a requested preference from an observed per-call tier. Output speed, a successful launch and an agent's self-report cannot prove the tier or a throughput guarantee.

[Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Configuration](https://learn.chatgpt.com/docs/config-file/config-reference)
