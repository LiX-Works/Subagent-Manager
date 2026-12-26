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

## Handoff and ownership

- Give each writer a non-overlapping file or module, including the lead. Serialize updates to shared manifests, databases, workbooks and final drafts. Use isolated copies or worktrees if outputs would otherwise collide.
- Give one operator control of each live app or browser session. Confirm tool access before transferring control. See [context and handoff](context-handoff.md) for sufficient briefs and a transfer procedure.
- Keep accepted work on follow-up. The lead checks the least certain assumption that could change the outcome. Resolve disagreements by aligning source versions, definitions, units and conditions before seeking another opinion. Track [acceptance and repair](execution-management.md#accept-or-repair) across all branches.

## Resume interrupted work

Confirm the last accepted artifact and each owner's state before continuing. See [interruption recovery](execution-management.md#resume-interrupted-work) for running, idle, unavailable and uncertain branches.

## Further delegation

The lead coordinates additional branches. Workers normally finish their own assignments and report dependencies to the lead. If another split is warranted and permitted, define the new owner, scope and checks first. Keep [past observations](experience.md) separate from current instructions.
