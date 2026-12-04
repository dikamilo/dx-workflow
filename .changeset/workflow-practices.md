---
"dx-workflow": minor
---

Workflow Practices (migrate-working-practices): `/dx-init` now writes default Workflow Practices into its managed `dx:workflow` block (short always-on agent rules plus a subagent model table set by a per-tier model/effort interview), and a re-run compares an existing block with the defaults by meaning, prints one drift table and writes only what you accept instead of replacing the block. `/dx-plan` gains a revise mode for an existing plan. `/dx-implement` stops and points at `/dx-plan` when a phase goes sideways; in auto mode a separate verifier subagent re-runs each phase's checks, a `(user-only)` row is handed over by fast-forwarding the work branch in the main checkout (`--ff-only`), and Finish becomes an ancestry check. Plans keep every `(user-only)` row in the final phase, and agent UI checks are headless smoke checks. Existing projects: re-run `/dx-init` to adopt the Workflow Practices.
