# Supervise delegated work

Keep the latest request, active owners, dependencies and evidence together. A short list in context usually suffices. Use a durable checkpoint when work may outlast the current context or a handoff requires one. Record accepted outputs, pending actions and the next check without including restricted data.

## Respond to events

Use only operations supported by the active runtime. The following names describe common Codex tools.

| Event | Lead action |
|---|---|
| New requirement while work is running | Relay it with `send_message` when available. Say which earlier instruction is superseded, what remains valid and which outputs need another check. |
| The owner is idle and another step is needed | Use `followup_task` for a targeted continuation if the same owner is still suitable. Check whether the previous step already completed. |
| Ownership or status is unclear | Compare delivered messages with actual outputs and, when useful, `list_agents`. A retained record alone cannot confirm liveness. |
| A real dependency is outstanding | Advance independent work first. Use `wait_agent` with a meaningful wait. A timeout alone does not establish failure. |
| A branch stalls | Inspect visible progress, errors and artifacts. Supply missing context, narrow the scope or take over. Avoid retries without a change in evidence or method. |
| A branch is canceled or could conflict with another write | Stop affected work with `interrupt_agent` when available. Reconcile descendants, queued actions and separately running jobs before assigning a new writer. |

An interrupt cannot undo completed actions. Stop only owned work within the user's authority. Preserve verified outputs and disclose pending effects. Respect cancellations across every affected branch. Do not restart canceled work unless the user asks. If requirements change, recheck downstream work before integrating it.

## Accept or repair

1. Match actual outputs to the latest request. Separate completed, unintegrated, missing, blocked and uncertain parts. Reconcile identifiers, exclusions and duplicates. Equal counts can conceal a substituted record.
2. Check the saved artifact or resulting state. Verify consequential claims against original sources or a focused reproduction. For research, select the [checks that can change the conclusion](scientific-verification.md#choose-checks-by-deliverable). For a mechanical batch, check every record against the agreed transformation and isolate exceptions.
3. Repair the smallest affected part with the owner or take over directly. Keep verified work unless changed inputs invalidate it. For essential source failures, try other authorized routes, such as an available search tool or the optional `agent-search-booster` skill. Report the specific access gap if full evidence remains unavailable.
4. Check the integrated result separately. Reconcile units, versions, references and conclusions. Verify every required output, including work retained by the lead. Confirm that no stale writer can change an accepted artifact.

## Resume interrupted work

Reconcile the latest user request and cancellations with files, live jobs, messages and current rule versions. The cause of a pause is optional. If several branches paused, check each before restarting any. Prioritize work that unblocks others.

- **Running** — keep the owner, relay changes and avoid duplicate work.
- **Idle and reachable** — verify saved results and request only the unfinished part.
- **Unavailable** — recover accessible artifacts, check for prior effects and reassign only the remaining scope with current inputs, permissions and ownership.
- **Uncertain** — inspect the smallest decisive artifact or live state. Keep missing history unknown. Never repeat a consequential action solely because a receipt is missing.

For example, after an interrupted publication, inspect the target revision before retrying. If the remote already contains the intended change, verify it and finish the outstanding checks. If the remote differs, reconcile the difference first. A missing local confirmation does not settle the outcome.

## Long-running assignments

The lead owns iteration and stopping conditions, including in Persistent mode. Define a bounded outcome, how to test it, what would justify another attempt and when to stop. For monitoring, specify what to observe, when to act and when monitoring ends. At a milestone, verify the current result and preserve enough evidence to continue. Stop at acceptance, cancellation, the agreed boundary or a concrete unresolved blocker.
