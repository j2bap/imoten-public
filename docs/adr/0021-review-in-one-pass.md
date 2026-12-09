# 0021: Review in one pass

**Status:** Accepted on 2026-12-09.

## Context

`dev-review` is Imoten's own review skill. The first port added it, and upstream pstack has no review skill. It always ran the complexity, craft, and testing persona lenses, added the runtime, distributed-systems, security, and performance lenses that applied, and started one parallel subagent per lens when slots were free. The hand-picked persona files live in `skills/dev-review/references/lenses/`.

On 2026-12-09 a local test under [ADR 0007](./0007-gate-model-and-skill-promotion.md) reviewed three branches of one made-up service. Each branch held two planted defects. Each setup reviewed each branch three times on `gpt-6.1-sol`, and a blinded Claude judge scored the reports against an answer key.

| Setup | Runs passed | Output tokens | Input tokens | Minutes |
| --- | --- | --- | --- | --- |
| Persona panel at `low` effort | 9 of 9 | 37,174 | 6,274,719 | 13.2 |
| One reviewer at `xhigh` effort | 8 of 9 | 84,958 | 4,362,348 | 40.6 |
| One reviewer at `low` effort | 9 of 9 | 17,784 | 2,048,101 | 9.8 |

The token and minute columns sum the nine runs. All three setups found the same defects: both defects on two branches, and one of the two on the third. OpenAI's safety filter stopped one `xhigh` run. `npm run hillclimb:compare` accepted one reviewer at `low` over the panel, with a 55% lower median of generated tokens.

## Decision

`dev-review` reviews the change itself in one pass and starts no subagents. It covers the lenses that the change needs, at the session's effort.

## Consequences

- A review uses about half the output tokens, a third of the input tokens, and three quarters of the time.
- `dev-review` no longer reads persona files. This change removed 13 of them and their `lenses.md` index; the commit before it has the last copy. The React lens stays, because `tracen` reads it.
- The test covered one repository, six planted defects, and one model. No branch needed accessibility, React, or build-performance expertise. Every setup missed a query that runs once per invoice, so the panel caught nothing that one reviewer missed. Before you restore the panel for a model family, rerun the comparison under ADR 0007.
