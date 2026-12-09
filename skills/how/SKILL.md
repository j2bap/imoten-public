---
name: how
description: "Explain how a codebase or subsystem works, including runtime flow, ownership, and placement. Use why for rationale."
---

# How

Delegation and optional capabilities follow `../poteto-mode/references/codex-agent-runtime.md`.

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

## 1. Explain

By default, the parent explores and explains in one pass. Work from the user's question and this brief:

> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase.

When the subsystem is too large to read in this session, give the question and the same brief to one read-only agent with the exact `How explorer` pair instead.

## 2. Present

Present the explanation. When an agent wrote it, light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.
