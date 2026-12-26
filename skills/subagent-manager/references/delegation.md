# Assign useful responsibilities

## Select the kind of help

| Responsibility | What to provide | What should come back |
|---|---|---|
| Execution | Agreed method, input set, writable scope and checks | Usable artifacts, actual checks, exceptions and unfinished work |
| Consultation | An unresolved decision, the available options and relevant constraints | A recommendation, evidence, alternatives and what would change the decision |
| Independent analysis | A neutral question, original data, conditions and material counterevidence | A fresh conclusion, uncertainty and a test that distinguishes plausible alternatives |
| Critical review | An existing claim, patch or draft and the original requirements | Reproducible findings with locations and impact, or a precise account of checks that found no issue |

For an independent judgment, choose a fresh context and omit the lead's preferred answer. Someone who has seen that answer can still critique it. Describe that work as review. Changing models alone does not create independent evidence. Choose [native settings](native-models.md) by the decision involved.

## Partition work and choose timing

- Prioritize work that unlocks the next decision. Resolve a shared ambiguity once before splitting dependent calculations. Avoid assigning the same question to several workers without a specific reason.
- Split on natural boundaries such as source sets, hypotheses, modules or independent checks. Give each part an owner and a usable endpoint. If one phase repeatedly returns for advice, consider assigning the whole phase to a capable worker.
- Separate large intermediate material from the lead's working context. Ask for record IDs, exact source locations and the evidence needed for each conclusion. Keep bulky extracts in authorized task files when useful.
- Before starting another branch, weigh the time saved against the cost of restoring several paused branches. Include nested work. Prefer modest concurrency and verifiable intermediate results. Leave slots unused when overlap adds little.

For example, while the lead reviews a proposed algorithm, a worker can examine test failures and return a minimal failing input. A separate reviewer can later evaluate the original specification without seeing the proposed fix. A single error message already in view rarely justifies a handoff.

## Supply sufficient context

Scale the message to the assignment, without a compulsory form or word count. Include details that affect the result:

- The original user goal, current phase, confirmed decisions, and specific question or work to resolve.
- Necessary source paths or excerpts, actual failures, and verifiable evidence. Distinguish observed facts, assumptions, and the lead's proposal.
- Relevant methods already tried, their outcomes, and reasons for rejecting alternatives, especially for a consultation without shared history.
- File/module ownership, applicable authorization, the expected result, and meaningful completion criteria.

A short factual check may need only a few sentences. A major judgment may need substantial original phase material. Let the delegate read necessary files instead of copying an entire project, but do not replace essential evidence with only a summary of the lead's view. Do not provide or request hidden chain-of-thought; encrypted reasoning is not an ordinary handoff document.

`none` removes parent conversation history, not instructions, tools, environment information, or filesystem permissions. `all` supplies available history at creation and still needs a concrete assignment. Numeric history limits are optional only where the interface supports them with the intended model selection; a large number does not establish complete historical coverage.

When key context is missing, the delegate should read assigned materials first and then describe the remaining gap to the lead. The lead resolves ordinary clarification. Coordinate a material scope expansion before acting; the lead takes genuinely new authorization or consequential user choices to the user.

## Shared files and live sessions

Agents may share a working directory and immediately see each other's edits. Task names do not reserve files, and a textual read-only request is not an operating-system sandbox.

Assign non-overlapping files/modules before concurrent editing. The lead observes the same ownership. Independent output files can share a project; reconcile them before updating a shared database or final document. Serialize edits to genuinely shared files. Use a copy or worktree when isolation materially helps, not universally. Give each live application session one operator.

Keep work within the user's task and existing authorization. External CLIs have separately configured contexts and integrations; identify their directory and execution restrictions rather than assuming the native agent environment. Textual scope, plan mode, or a sandbox label does not prove a specific file restriction is enforced.

For routine replacement, prefer an in-place patch or complete file replacement over separate deletion and recreation calls. If interrupted, inspect resulting files and restore a missing reference from its preserved backup before resuming. This does not authorize cleanup of unrelated files.

## Follow-ups and acceptance

Use `send_message` to provide information without starting a new turn. Use `followup_task` for additional work under the active interface's behavior. Explain new evidence, changed requirements, and prior results to preserve. Reuse a delegate for related work; start a new one when a genuinely independent view or distinct configuration helps. Use unique names and inspect uncertain outcomes before recreating tasks.

A follow-up should not automatically replay completed writes or regenerate the entire result. State completed and unfinished portions clearly. Notifications or turn completion are not acceptance of the whole assignment. Waiting for updates is not a task deadline.

Accept results through relevant artifacts, sources, coverage, or behavior. Avoid repeating every specialist step, fixed review counts, or automatic final reviewers. Preserve important conditions and uncertainty when integrating results. Resolve disagreements using sources or focused checks rather than model reputation or intuition.

If many steps repeatedly need consultation, consider handing over the difficult portion end to end. Narrow failed work, add missing context, or take over when useful. Do not silently change the user's lead model or retry indefinitely.

## Resume interrupted work

Use observable current state; the interruption cause need not be known. First reconcile current requirements, existing outputs, and whether the previous delegate can continue. If unclear, make a minimal status check or bounded follow-up using the available interface before treating it as unavailable or finished.

- **Can continue:** prefer the same delegate and its available context. If still running, do not create a duplicate worker. Supply only necessary updates and unfinished work; fill demonstrated context gaps without rebuilding the whole handoff. Accept saved completed work before requesting more.
- **Cannot continue:** preserve accessible messages, processing records, and artifacts. Separate completed, not yet integrated, unfinished, and uncertain portions. Recover from existing records, then give a replacement or the lead only the remaining work, necessary background, current Skill paths/versions, output locations, and explicit file ownership. Missing records stay unknown; do not invent progress or rerun verified completed work.

Retained history does not prove runtime availability; a successful call does not prove complete context retention. For long work, reuse an existing checkpoint where useful, identify authoritative current state, and mark obsolete state as superseded. Keep recovery records proportional: no mandatory new log, full transcript copy, or file duplication for every pause.

## Further delegation

The lead coordinates additional branches. Workers normally finish their own assignments and report dependencies to the lead. If another split is warranted and permitted, define the new owner, scope and checks first. Keep [past observations](experience.md) separate from current instructions.
