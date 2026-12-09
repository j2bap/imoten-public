---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for $swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
---

# Swarm

Delegation and optional capabilities follow `../poteto-mode/references/codex-agent-runtime.md`.

## Start

Open a todolist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. Pick the exact `Swarm worker` pair from the shared pstack model-role map. For a model race, assign every arm an exact configured pair up front. If a pair cannot run, stop that lane and report it. Do not inherit or substitute a model.
4. Give each worker its own writable output when it writes. Prefer one cloud VM or remote task per writer. For disposable output, use `/tmp/<slug>/worker-<n>/`. Do not create Git worktrees. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

After proving independent reads or isolated writes, pass the N worker lanes through the ready-lane gate in the central runtime contract with the step 3 pair. Start at most two ready workers together, then refill as workers finish. A worker that needs local devices or live-control capabilities stays on the surface that provides them.

For a non-default base, select the exact isolated checkout or branch before dispatch and name it in the brief.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a worker drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and respawn that worker once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
