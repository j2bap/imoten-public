# 0019: Use native Orchestrate tools

**Status:** Superseded on 2026-12-09 by [ADR 0020](./0020-follow-upstream-cuts.md). Upstream pstack 0.15.51 deletes the Orchestrate playbook and routes program-scale work to `figure-it-out`.

## Context

Pstack 0.15.36 removes its `orch` CLI and replaces the fixed store protocol with an agent workflow. Imoten has local launchers and TypeScript checks for that CLI, so copying only the upstream deletion leaves broken commands.

## Decision

Remove the CLI, store, launcher, tests, and TypeScript configuration together. Use supported subagent tools for lifecycle and an explicit operator-provided state root for standing orders, ownership, and verifier receipts. Keep one writer per branch. Keep Codex capacity, exact model-role pairs, forge selection, merge gates, and stop orders.

This replaces the Orchestrate store protocol.

## Reason

One workflow owns program coordination. Removing the old protocol avoids duplicate records and broken launchers. An explicit state root preserves recovery without assuming a Cursor Project store.
