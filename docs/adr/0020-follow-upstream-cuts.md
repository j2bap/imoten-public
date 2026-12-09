# 0020: Follow upstream cuts

**Status:** Accepted on 2026-12-09. Supersedes [ADR 0015](./0015-keep-guardrails-upstream-cuts-for-one-model.md) and [ADR 0019](./0019-use-native-orchestrate-tools.md).

## Context

ADR 0015 kept instructions that upstream pstack removed because one frontier model followed them without the text. By pstack 0.15.51, upstream had cut most skills and playbooks to shorter text. It folded the multi-agent `why`, `how`, `reflect`, and `architect` flows into one file each and deleted the Orchestrate playbook. The retained local text made 56 of the 72 adapted files conflict in the 0.15.51 refresh.

The Claude blog post [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) (2026-12-08) reports the same pattern for current models. On its support-desk benchmark, verification rituals, a reviewer on every tool call, mandatory delegation, and emphatic instructions raised cost by 11 to 89 percent with no accuracy gain. Imoten's remote roles run current GPT-6 models.

## Decision

Take upstream's text in every refresh. Keep a local difference only when it is one of these:

- A Codex host adaptation, such as `$skill` names, the Codex agent runtime contract, Codex task history, thread heartbeats, or the forge reference.
- Text that another active ADR requires, such as exact model-role pairs (ADR 0002) or bounded output (ADR 0010).

Model routing stays local. Imoten does not take upstream's model slugs, effort caps, or panel models, because ADR 0002 requires exact proven pairs.

Program-scale work routes to `figure-it-out`, as it does upstream, so the Orchestrate playbook and ADR 0019's state-root protocol go away.

The owner also removed the `thermos`, `thermo-nuclear-review`, and `thermo-nuclear-code-quality-review` skills. They came from separate upstream plugins, not from pstack. `dev-review` remains the review skill.

## Consequences

A weaker model, such as the DeepSeek profile or the local operator, can lose a step that upstream now leaves to the model. Restore a step only when a local test under ADR 0007 shows that a model family needs it, and record that path in the compatibility map. Future refreshes conflict only where Codex differs from the original host.
