---
change_id: migrate-working-practices
title: Migrate field-tested working practices into the dx skills and the dx-init managed block
type: feature
effort: null
slice: null
status: archived
created: 2026-12-04
updated: 2026-12-04
archived_at: 2026-12-04
---

## Notes
Source: rules and agent memories gathered while using the dx workflow in another project. They improve how the workflow runs and should move into the workflow itself. Each rule goes to one of two places:

- **Into a skill** when it governs one skill's behavior (e.g. `dx-plan` Progress layout, `dx-implement` auto-mode verification and handoff).
- **Into the always-loaded agent rules**: the dx-workflow section that `dx-init` writes into the target project's `CLAUDE.md`/`AGENTS.md` managed block, for rules the agent must see at all times.

Open question for frame/plan: some rules are specific to the source project (`playwright-cli`, i18n keys, one locale and desktop width). Decide whether each becomes a general rule, a configurable default, or is left out.

Rules as given (verbatim):

### Working practices
- Re-plan, don't push through. When an implementation phase goes sideways (plan assumption proves wrong, scope grows, fixes pile up), stop and update the plan via `/dx-plan` instead of patching forward. A plan that one-shots the implementation is cheaper than a long fix-up.
- Turn corrections into durable rules. When the user corrects you, record it where it will be read next time: a rule for how agents work goes under "Working practices" in this file, a rule about code goes to `/dx-standards-update`, and a one-off warning or decision goes to `/dx-lesson`. Standards and lessons load only when a plan matches them, so agent workflow rules don't belong there.
- Fix bugs end to end. Given a bug report, failing test or failing pipeline, reproduce and fix it without asking how — use `/dx-diagnose`. Ask only when the expected behaviour itself is unclear.
- Don't ship a hack silently. If a fix works but is a workaround, say so and offer the clean redo, using what you now know about the problem.
- Run independent work in parallel sessions. Context-only skills (research, frame, plan, review, brainstorm, discover) can run beside `/dx-implement` in the main checkout; a session that edits code beside another needs its own worktree under `.worktrees/`.
- Keep the main context clean. Push broad searches, log reading and transcript reading to subagents and keep only their conclusions. Split independent questions across parallel subagents, and have a separate subagent check non-trivial conclusions. In `/dx-implement` auto mode the coordinator delegates verification too: after each implementer returns, a separate verifier subagent (general-purpose, not Explore or Plan, which skip this file) re-runs the phase's Automated and `(agent-runnable)` Manual rows and reports evidence. The coordinator ticks only on that evidence, commits and writes `handoff.md`.
- Put user-only checks at the end of a plan. In a plan's `## Progress`, every `(user-only)` Manual row goes in the final phase; earlier phases keep only Automated and `(agent-runnable)` rows. Implementation shouldn't stop at every phase for a hand check.
- Hand the running app over from the main checkout. Before asking the user to look at the running app, fast-forward the work branch in the main checkout to the worktree's HEAD (`git merge --ff-only <scratch-branch>`) and ask them to run it there, never from `.worktrees/<id>`. If it can't be fast-forwarded, stop and say so. A work branch fast-forwarded this way has not "moved" for dx-implement's Finish check.
- Run UI checks headless with `playwright-cli`. Every agent browser check of the app uses the `playwright-cli` skill, headless (never `--headed`); no Chrome DevTools MCP or other browser tool. Say "headless playwright-cli" in every brief that includes a UI check.
- Keep agent visual checks basic. Changed screens render without errors or raw i18n keys, and dialogs open: one locale, one desktop width, each check once. No screenshot matrices; the user reviews visuals by hand at the end.
- Package repeated procedures. If a multi-step manual procedure comes up a second time, propose a project skill under `.claude/skills/` (committed) rather than re-deriving it.

### Subagent models
Set the model and effort explicitly on every subagent (the Agent tool's `model` and `effort` parameters), chosen by how much judgment the task needs:

| Work | Model | Effort |
| --- | --- | --- |
| Research and design — the output shapes a decision: investigating an open question, comparing approaches, designing a module or plan | Opus | high |
| Implementation and verification — writing or changing code to a known goal, or checking that a change does what its plan says | Sonnet | high |
| Mechanical — fully specified up front, with no judgment calls left | Haiku | medium |

If a task mixes kinds, pick the row for its most judgment-heavy part.
