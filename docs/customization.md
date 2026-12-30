# Customize Subagent Manager

The archived diagram in the README illustrates an earlier multi-model setup. The installed [skill](../skills/subagent-manager/SKILL.md) and its [native model guide](../skills/subagent-manager/references/native-models.md) define the current behavior. Copy the entire `skills/subagent-manager/` directory to a supported skills location. Keep your deployment choices in one place and compare them when updating.

## Choose a native profile

The included profile keeps your lead model and uses one native delegate model, GPT-6.3 Astra. It chooses `medium` for fully checkable mechanical batches, `xhigh` for analysis and implementation, and `max` for difficult or consequential decisions. These are examples of compatible choices in a supporting runtime. The skill cannot grant access to a model or override runtime policy.

| Desired behavior | What to configure |
|---|---|
| Use the included profile | Confirm that your runtime offers the selected model and effort values. Leave the current service tier unchanged. |
| Use another native model | Specify the supported model in your request or replace the reference model in your installed copy. Map the three kinds of work to levels the model actually supports. Keep explicit user requirements intact. |
| Use different models for different roles | Specify the permitted role-to-model mapping. Give each independently configured worker a fresh brief when inherited settings would conflict. |
| Require Fast for every worker | Opt in only after checking access and any cost implications. Require an explicit selection or confirmed inheritance, including on follow-ups. If unavailable, keep the work with the lead. |

To make delegation planning discoverable, you can add the following reminder to your own project instructions. Adapt the name if you renamed the skill.

```text
Before planning a substantial task, requesting an independent review or
starting a subagent, consult $subagent-manager. Keep routine work with
the lead and respect explicit requests for solo work.
```

## Try a small exercise

```text
Use $subagent-manager to plan a review of four reports, A through D.
Existing notes cover A, B, B and D. The source for C is unavailable.
The lead prefers one explanation but wants an independent assessment.
Return a handoff and an acceptance plan only. Do not start any workers.
```

A useful plan identifies the missing source and duplicate, avoids passing the lead's preferred answer to the independent analyst, and separates evidence from assumptions. It leaves C unresolved and preserves verified work. See [practical checks](../skills/subagent-manager/references/experience.md) for further exercises.

## Keep integrations optional

Native delegation requires neither an external provider nor a usage ledger. Check [external handoffs](../skills/subagent-manager/references/external-agents.md) before sharing any material.

- **AGY / Gemini** needs an authorized CLI and PowerShell 7 for the supplied wrapper. Locate `agy` on `PATH` or pass `-Executable`. Keep prompt files and results outside public checkouts. Relative output paths use the current PowerShell folder. Pass an absolute path when the wrapper runs from several locations. The result summary excludes workspace paths and raw usage information. The answer may still contain private content.
- **Grok** needs a separately configured CLI. [Usage reminders](../skills/subagent-manager/references/grok-budget.md) are opt-in. The optional Python ledger accepts supplied snapshots. If adapting the sample policy, keep the day boundary and threshold in sync with `TZ` and `REMINDER_THRESHOLD_PP`. Preserve existing data with `--state-dir`.
- **Networking** stays as configured. The [optional Windows helper](windows-proxy/README.md) and AGY wrapper accept an authorized process-level proxy. Omit `-ProxyUri` on the AGY wrapper to inherit the existing environment.

Use synthetic inputs for shared examples. Exclude credentials, account snapshots, raw transcripts, signed links and generated outputs from commits.
